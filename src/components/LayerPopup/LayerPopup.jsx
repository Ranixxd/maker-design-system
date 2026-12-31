import { useEffect, useState, useRef, useCallback } from 'react';
import IconButton from '../IconButton/IconButton';
import Title from '../Title/Title';
import { OverlayCloseContext } from '../overlayClose.js';
import styles from './LayerPopup.module.css';

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(
    () => typeof window !== 'undefined' && window.innerWidth < 768
  );
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const handler = (e) => setIsMobile(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);
  return isMobile;
}

function snapNearest(value, points) {
  return points.reduce((prev, curr) =>
    Math.abs(curr - value) < Math.abs(prev - value) ? curr : prev
  );
}

/* 탭(보통 2~6px 안에서 끝난다)과 드래그를 가르는 최소 거리 */
const SNAP_SWIPE_PX = 8;

const CLOSE_RATIO = 0.12;
const CLOSE_MAX_PX = 56;
const SNAP_CLOSE_RATIO = 0.85;

const openStack = [];
let scrollLocks = 0;

function rubberBand(value, min, max) {
  if (value > max) return max + (value - max) * 0.12;
  if (value < min) return min + (value - min) * 0.12;
  return value;
}

export default function LayerPopup({
  isOpen,
  onClose,
  title,
  titleIcon,
  titleAction,
  description,
  headerStart,
  headerEnd,
  children,
  toolbar,
  footer,
  mobileType = 'sheet',
  desktopType = 'modal',
  still = false,

  // Sheet-only props
  initialSnap = 'auto',
  snapPoints = null,
  closeable = true,
  closeLabel = '닫기',

  dim = true,

  className,
  headerClassName,
  bodyClassName,
  footerClassName,
  ...props
}) {
  const isMobile = useIsMobile();
  const panelRef = useRef(null);

  // null = auto height, number = fixed dvh percentage
  const [heightPct, setHeightPct] = useState(null);
  const [snapping, setSnapping] = useState(false); // controls height transition

  // Ref to always read latest heightPct inside touch handlers
  const heightPctRef = useRef(null);
  useEffect(() => { heightPctRef.current = heightPct; }, [heightPct]);

  const drag = useRef({ active: false, startY: 0, startH: 0 });
  const bodyRef = useRef(null);

  /* 바깥 클릭 닫기는 pointerdown과 click이 모두 스크림일 때만 받는다.
     필드에서 텍스트를 드래그 선택하다 밖에서 떼면 click이 공통 조상인 스크림에 떨어지기 때문이다 */
  const downOnOverlay = useRef(false);

  const isSheet = isMobile && mobileType === 'sheet';
  const minH = closeable ? 0 : 20;

  // Reset state on open
  useEffect(() => {
    if (isOpen) {
      setHeightPct(initialSnap === 'auto' ? null : initialSnap);
      setSnapping(false);
    }
  }, [isOpen, initialSnap]);

  const selfRef = useRef({});
  useEffect(() => {
    if (!isOpen) return undefined;
    const me = selfRef.current;
    openStack.push(me);
    return () => {
      const i = openStack.indexOf(me);
      if (i >= 0) openStack.splice(i, 1);
    };
  }, [isOpen]);

  // ESC to close (only when closeable)
  useEffect(() => {
    if (!isOpen) return undefined;
    const handler = (e) => {
      if (e.key !== 'Escape' || !closeable) return;
      if (openStack[openStack.length - 1] !== selfRef.current) return;
      onClose();
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [isOpen, onClose, closeable]);

  useEffect(() => {
    if (!isOpen) return undefined;
    scrollLocks += 1;
    document.body.style.overflow = 'hidden';
    return () => {
      scrollLocks -= 1;
      if (!scrollLocks) document.body.style.overflow = '';
    };
  }, [isOpen]);

  const measureH = () => {
    const panel = panelRef.current;
    if (!panel) return 50;
    return (panel.getBoundingClientRect().height / window.innerHeight) * 100;
  };

  const onTouchStart = useCallback((e) => {
    const h = measureH();
    drag.current = { active: true, startY: e.touches[0].clientY, startH: h, startPx: panelRef.current ? panelRef.current.getBoundingClientRect().height : 0, lastY: undefined };
    setSnapping(false);
    setHeightPct(h); // auto → fixed so dragging has a baseline
  }, []);

  const onTouchMove = useCallback((e) => {
    if (!drag.current.active) return;
    drag.current.lastY = e.touches[0].clientY;
    const deltaPct = ((drag.current.startY - e.touches[0].clientY) / window.innerHeight) * 100;
    const raw = drag.current.startH + deltaPct;
    const free = !snapPoints || snapPoints.length === 0;
    setHeightPct(rubberBand(raw, minH, free ? drag.current.startH : 90));
  }, [minH, snapPoints]);

  const onTouchEnd = useCallback(() => {
    if (!drag.current.active) return;
    drag.current.active = false;
    setSnapping(true);

    const h = heightPctRef.current ?? measureH();

    if (snapPoints && snapPoints.length > 0) {
      const sorted = [...snapPoints].filter((v) => v >= minH).sort((a, b) => a - b);
      const startSnap = snapNearest(drag.current.startH, sorted);
      const upPx = drag.current.lastY === undefined ? 0 : drag.current.startY - drag.current.lastY;
      if (Math.abs(upPx) < SNAP_SWIPE_PX) { setHeightPct(startSnap); return; }
      if (upPx > 0) {
        const higher = sorted.filter((v) => v > startSnap);
        setHeightPct(higher.length ? snapNearest(h, higher) : startSnap);
        return;
      }
      const lower = sorted.filter((v) => v < startSnap);
      if (closeable && h < sorted[0] * SNAP_CLOSE_RATIO) { onClose(); return; }
      if (lower.length) { setHeightPct(snapNearest(h, lower)); return; }
      if (closeable) { onClose(); return; }
      setHeightPct(startSnap);
      return;
    }

    /* 제자리로 돌아간 뒤 auto 높이로 되돌린다. 내용이 바뀌면 높이가 따라가야 한다 */
    const downPx = drag.current.lastY === undefined ? 0 : drag.current.lastY - drag.current.startY;
    if (closeable && downPx > Math.min(CLOSE_MAX_PX, drag.current.startPx * CLOSE_RATIO)) {
      onClose();
      return;
    }
    if (!closeable && h < 20) {
      setHeightPct(20);
      return;
    }
    setHeightPct(drag.current.startH);
    const back = initialSnap === 'auto' ? null : initialSnap;
    setTimeout(() => { if (!drag.current.active) { setSnapping(false); setHeightPct(back); } }, 320);
  }, [snapPoints, closeable, minH, onClose, initialSnap]);

  /* 본문 드래그는 첫 touchmove에서 시트가 가질지 정한다. 브라우저가 스크롤을 시작하면 이후 touchmove를 취소할 수 없다.
     preventDefault를 쓰려면 non-passive여야 해 React onTouchMove 대신 직접 붙이고, 렌더마다 새로 생기는 핸들러는 ref로 최신 것을 부른다 */
  const dragFns = useRef(null);
  dragFns.current = { onTouchStart, onTouchMove, onTouchEnd };
  useEffect(() => {
    const body = bodyRef.current;
    if (!isOpen || !isSheet || !body) return undefined;
    let y0 = null, x0 = 0, on = false;
    const ts = (e) => {
      on = false;
      y0 = null;
      if (e.touches.length !== 1 || body.scrollTop > 0) return;
      if (e.target.closest && e.target.closest('input, textarea, select, [contenteditable="true"], [role="slider"]')) return;
      y0 = e.touches[0].clientY;
      x0 = e.touches[0].clientX;
    };
    const tm = (e) => {
      if (y0 === null) return;
      if (!on) {
        const dy = e.touches[0].clientY - y0, dx = Math.abs(e.touches[0].clientX - x0);
        if (dy <= 0 || dx > dy || body.scrollTop > 0) { y0 = null; return; }
        on = true;
        dragFns.current.onTouchStart({ touches: [{ clientY: y0 }] });
      }
      if (e.cancelable) e.preventDefault();
      dragFns.current.onTouchMove(e);
    };
    const te = () => {
      if (on) dragFns.current.onTouchEnd();
      y0 = null;
      on = false;
    };
    body.addEventListener('touchstart', ts, { passive: true });
    body.addEventListener('touchmove', tm, { passive: false });
    body.addEventListener('touchend', te);
    body.addEventListener('touchcancel', te);
    return () => {
      body.removeEventListener('touchstart', ts);
      body.removeEventListener('touchmove', tm);
      body.removeEventListener('touchend', te);
      body.removeEventListener('touchcancel', te);
    };
  }, [isOpen, isSheet]);

  if (!isOpen) return null;

  const panelClass = isSheet
    ? styles.sheet
    : (isMobile ? mobileType === 'page' : desktopType === 'page') ? styles.page : styles.modal;

  // Inline style: only set height when we have a fixed value (not auto)
  const sheetStyle = isSheet
    ? {
        ...(heightPct !== null && { height: `${Math.max(0, heightPct)}dvh` }),
        transition: snapping ? 'height var(--motion-duration-medium-2) var(--motion-easing-standard)' : 'none',
      }
    : {};

  return (
    <div
      className={[styles.overlay, dim ? null : styles.clear, still && styles.still].filter(Boolean).join(' ')}
      onPointerDown={(e) => { downOnOverlay.current = e.target === e.currentTarget; }}
      onClick={(e) => {
        const fromOverlay = downOnOverlay.current && e.target === e.currentTarget;
        downOnOverlay.current = false;
        if (closeable && fromOverlay) onClose();
      }}
    >
      <div
        ref={panelRef}
        className={[styles.panel, panelClass, still && styles.still, className].filter(Boolean).join(' ')}
        style={sheetStyle}
        role="dialog"
        aria-modal="true"
        aria-label={typeof title === 'string' ? title : undefined}
        {...props}
        onClick={(e) => e.stopPropagation()}
      >
        {isSheet ? (
          // 드래그 가능한 헤더 영역 (그립 바 + 타이틀/닫기 버튼 포함)
          <div
            className={styles.sheetHandle}
            onTouchStart={onTouchStart}
            onTouchMove={onTouchMove}
            onTouchEnd={onTouchEnd}
          >
            <div className={styles.handleBar} />
            {(title || closeable || headerStart || headerEnd) && (
              <div className={[styles.header, headerClassName].filter(Boolean).join(' ')}>
                {headerStart && <div className={styles.headerStart}>{headerStart}</div>}
                {title && <Title size="sm" align="center" icon={titleIcon} action={titleAction} description={description} className={styles.title}>{title}</Title>}
                {headerEnd
                  ? <div className={styles.headerEnd}>{headerEnd}</div>
                  : closeable && <IconButton icon="X" size="md" className={styles.closeBtn} onClick={onClose} aria-label={closeLabel} />}
              </div>
            )}
          </div>
        ) : (
          <div className={[styles.header, headerClassName].filter(Boolean).join(' ')}>
            {headerStart && <div className={styles.headerStart}>{headerStart}</div>}
            {title && <Title size="sm" align="center" icon={titleIcon} action={titleAction} description={description} className={styles.title}>{title}</Title>}
            {headerEnd
              ? <div className={styles.headerEnd}>{headerEnd}</div>
              : closeable && <IconButton icon="X" size="md" className={styles.closeBtn} onClick={onClose} aria-label={closeLabel} />}
          </div>
        )}

        {toolbar && <div className={styles.toolbar}>{toolbar}</div>}
        <div ref={bodyRef} className={[styles.body, bodyClassName].filter(Boolean).join(' ')}>
          <OverlayCloseContext.Provider value={onClose}>{children}</OverlayCloseContext.Provider>
        </div>
        {footer && <div className={[styles.footer, footerClassName].filter(Boolean).join(' ')}>{footer}</div>}
      </div>
    </div>
  );
}
