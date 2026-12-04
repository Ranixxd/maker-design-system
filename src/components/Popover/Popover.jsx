import {
  cloneElement, useCallback, useEffect, useId, useLayoutEffect, useRef, useState,
} from 'react';
import { createPortal } from 'react-dom';
import { OverlayCloseContext } from '../overlayClose.js';
import styles from './Popover.module.css';

/* 가장자리 여백은 CSS의 --popover-edge를 읽어 한 곳에서만 관리한다. 읽지 못하면 8(spacing-2) */
const 가장자리여백 = (el) => {
  const v = parseFloat(getComputedStyle(el).getPropertyValue('--popover-edge'));
  return Number.isFinite(v) ? v : 8;
};

export default function Popover({
  trigger,
  children,
  side = 'bottom',
  align = 'end',
  label,
  className,
  panelClassName,
  onOpenChange,
  portal = false,
}) {
  const [open, setOpen] = useState(false);
  const [보정, set보정] = useState({ shiftX: 0, flipped: false });
  const rootRef = useRef(null);
  const triggerRef = useRef(null);
  const panelRef = useRef(null);
  const panelId = useId();

  const close = useCallback((focusTrigger = true) => {
    setOpen(false);
    if (focusTrigger) triggerRef.current?.focus?.();
  }, []);

  useEffect(() => { onOpenChange?.(open); }, [open, onOpenChange]);

  useEffect(() => {
    if (!open) return;
    /* click이 아니라 pointerdown에서 닫아 누르는 순간 반응한다 */
    const onDown = (e) => {
      if (rootRef.current?.contains(e.target) || panelRef.current?.contains(e.target)) return;
      close(false);
    };
    /* Esc는 capture 단계에서 받아 전파를 끊는다. 아래 깔린 오버레이(LayerPopup·EditFrame)도 document에 먼저 등록한
       리스너가 있어 bubble 단계의 stopPropagation으로는 함께 닫히는 것을 막지 못한다 */
    const onKey = (e) => { if (e.key === 'Escape') { e.stopPropagation(); close(); } };
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey, true);
    return () => {
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('keydown', onKey, true);
    };
  }, [open, close]);

  /* 화면 밖 보정. paint 전에(useLayoutEffect) 재야 한 프레임 넘친 모습이 보이지 않는다.
     재기 전에 지난 보정을 지운다. 보정된 위치로 재면 보정이 풀린다 */
  useLayoutEffect(() => {
    if (!open) { set보정({ shiftX: 0, flipped: false }); return; }

    const 재고고치기 = () => {
      const el = panelRef.current;
      const trigger = triggerRef.current;
      if (!el) return;

      /* 펼칠 방향과 그쪽에 남은 높이. 세로는 밀면 트리거를 가리므로 반대쪽이 더 넓을 때만 뒤집는다.
         패널의 현재 위치가 아니라 트리거 위치와 scrollHeight로 잰다. 뒤집힌 위치로 재면 보정이 풀려 스크롤 중에 깜빡인다.
         남은 높이는 --popover-room으로 CSS에 넘겨 max-height를 막는다 */
      const 세로 = () => {
        const EDGE = 가장자리여백(el);
        const GAP = parseFloat(getComputedStyle(el).getPropertyValue('--popover-gap')) || 8;
        const t = trigger.getBoundingClientRect();
        const 높이 = window.innerHeight;
        const 필요 = el.scrollHeight;
        const 위칸 = t.top - GAP - EDGE, 아래칸 = 높이 - EDGE - t.bottom - GAP;
        let 아래로 = side === 'bottom';
        if (side === 'bottom' && 필요 > 아래칸 && 위칸 > 아래칸) 아래로 = false;
        if (side === 'top' && 필요 > 위칸 && 아래칸 > 위칸) 아래로 = true;
        el.style.setProperty('--popover-room', Math.max(0, 아래로 ? 아래칸 : 위칸) + 'px');
        return { 아래로, t, GAP, EDGE, 높이 };
      };

      /* portal이면 트리거 위치에서 바로 계산한다. 넘치면 밀고, 반대쪽이 넓으면 뒤집는다 */
      if (portal) {
        if (!trigger) return;
        const { 아래로, t, GAP, EDGE, 높이 } = 세로();
        const w = el.offsetWidth, h = el.offsetHeight;   // max-height 적용 뒤에 잰다
        const 폭 = window.innerWidth;
        let left = align === 'end' ? t.right - w : t.left;
        left = Math.min(Math.max(EDGE, left), 폭 - EDGE - w);
        let top = 아래로 ? t.bottom + GAP : t.top - GAP - h;
        top = Math.min(Math.max(EDGE, top), Math.max(EDGE, 높이 - EDGE - h));
        el.style.left = left + 'px';
        el.style.top = top + 'px';
        return;
      }

      el.style.transform = '';
      const EDGE = 가장자리여백(el);
      const r = el.getBoundingClientRect();
      const 폭 = window.innerWidth;

      let shiftX = 0;
      if (r.left < EDGE) shiftX = EDGE - r.left;               // 왼쪽으로 넘쳤다
      else if (r.right > 폭 - EDGE) shiftX = (폭 - EDGE) - r.right;  // 오른쪽으로 넘쳤다

      let flipped = false;
      if (trigger) flipped = 세로().아래로 !== (side === 'bottom');

      set보정({ shiftX, flipped });
    };

    재고고치기();
    /* 회전·resize·스크롤 때 다시 잰다. 패널 안 스크롤은 무시한다 */
    const 스크롤 = (e) => { if (!panelRef.current?.contains(e.target)) 재고고치기(); };
    window.addEventListener('resize', 재고고치기);
    window.addEventListener('scroll', 스크롤, true);
    /* portal이면 열린 뒤 내용이 바뀌어 패널 크기가 달라질 때도 다시 잰다 */
    const 크기 = portal && panelRef.current && typeof ResizeObserver !== 'undefined' ? new ResizeObserver(재고고치기) : null;
    if (크기) 크기.observe(panelRef.current);
    return () => {
      window.removeEventListener('resize', 재고고치기);
      window.removeEventListener('scroll', 스크롤, true);
      크기?.disconnect();
    };
  }, [open, side, align, portal]);

  /* 트리거에 ref·aria·onClick만 얹는다. 트리거에 이미 달린 ref도 함께 채운다 */
  const 트리거 = cloneElement(trigger, {
    ref: (node) => {
      triggerRef.current = node;
      const 원래 = trigger.ref;
      if (typeof 원래 === 'function') 원래(node);
      else if (원래 && typeof 원래 === 'object') 원래.current = node;
    },
    'aria-haspopup': 'dialog',
    'aria-expanded': open,
    'aria-controls': open ? panelId : undefined,
    onClick: (e) => {
      trigger.props.onClick?.(e);
      if (!e.defaultPrevented) setOpen((v) => !v);
    },
  });

  const 실제side = 보정.flipped ? (side === 'bottom' ? 'top' : 'bottom') : side;

  const 패널 = open && (
    <div
      ref={panelRef}
      id={panelId}
      role="group"
      aria-label={label}
      className={[styles.panel, portal ? styles.portal : [styles[실제side], styles[align]].join(' '), panelClassName].filter(Boolean).join(' ')}
      style={!portal && 보정.shiftX ? { transform: `translateX(${보정.shiftX}px)` } : undefined}
    >
      <OverlayCloseContext.Provider value={close}>
        {typeof children === 'function' ? children(close) : children}
      </OverlayCloseContext.Provider>
    </div>
  );

  return (
    <div className={[styles.root, className].filter(Boolean).join(' ')} ref={rootRef}>
      {트리거}
      {portal ? (패널 && createPortal(패널, document.body)) : 패널}
    </div>
  );
}

