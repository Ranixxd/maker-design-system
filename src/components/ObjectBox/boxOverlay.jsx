import { useCallback, useEffect, useLayoutEffect, useState } from 'react';
import Icon from '../Icon/Icon';
import styles from './ObjectBox.module.css';

/* ObjectBox·CropBox가 함께 쓰는 캔버스 위치 측정, 툴바 위치 계산, 툴바 */

export const BAR_GAP = 12;  // 선택 박스와 툴바 사이
export const BAR_EDGE = 8;  // 스테이지 끝과 툴바 사이
const BTN = 36;
const PAD = 4;              // 툴바 padding·gap(spacing-1)

export const el = (x) => (x && 'current' in x ? x.current : x);
export const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const sameRect = (a, b) => a && b && ['l', 't', 'w', 'h', 'bl', 'bt', 'br', 'bb'].every((k) => Math.abs(a[k] - b[k]) < 0.01);

/* 팝업 등장 애니메이션(scale) 중에는 측정 크기가 줄어 있어 배율 z로 나눠 되돌린다.
   반환값: l·t·w·h 캔버스 위치(offsetParent 기준), bl·bt·br·bb 스테이지 경계(캔버스 왼쪽 위 기준) */
export function useOverlayRect(ref, canvas, stage) {
  const [g, setG] = useState(null);
  const measure = useCallback(() => {
    const host = ref.current, cv = el(canvas);
    if (!host || !cv) return;
    const op = host.offsetParent;
    const cr = cv.getBoundingClientRect();
    if (!cr.width) return;
    const hr = op ? op.getBoundingClientRect() : cr;
    const z = op && op.offsetWidth ? hr.width / op.offsetWidth : 1;
    const sr = (el(stage) || op || cv).getBoundingClientRect();
    const next = {
      l: (cr.left - hr.left) / z, t: (cr.top - hr.top) / z, w: cr.width / z, h: cr.height / z,
      bl: (sr.left - cr.left) / z, bt: (sr.top - cr.top) / z, br: (sr.right - cr.left) / z, bb: (sr.bottom - cr.top) / z,
    };
    setG((prev) => (sameRect(prev, next) ? prev : next));
  }, [ref, canvas, stage]);

  useLayoutEffect(measure);
  useEffect(() => {
    const cv = el(canvas);
    if (!cv || typeof ResizeObserver === 'undefined') return undefined;
    const ro = new ResizeObserver(measure);
    ro.observe(cv);
    window.addEventListener('resize', measure);
    return () => { ro.disconnect(); window.removeEventListener('resize', measure); };
  }, [canvas, measure]);
  return g;
}

/* 감쌀 사각형 l·t·r·b는 캔버스 기준 화면 px다 */
export function placeBar({ l, t, r, b }, g, n, side = 'below') {
  const bw = n * BTN + (n - 1) * PAD + PAD * 2, bh = BTN + PAD * 2;
  const below = b + BAR_GAP, above = t - BAR_GAP - bh;
  const fitsBelow = below + bh <= g.bb - BAR_EDGE, fitsAbove = above >= g.bt + BAR_EDGE;
  let y;
  if (side === 'above') y = fitsAbove ? above : fitsBelow ? below : g.bt + BAR_EDGE;
  else y = fitsBelow ? below : fitsAbove ? above : g.bt + BAR_EDGE;
  const x = clamp((l + r) / 2 - bw / 2, g.bl + BAR_EDGE, Math.max(g.bl + BAR_EDGE, g.br - BAR_EDGE - bw));
  return { x, y };
}

/* lucide flip-horizontal-2가 상하 삼각형 모양이라 좌우 반전 아이콘을 직접 그린다.
   strokeWidth 1.8은 Icon sm의 실제 굵기 1.5px에 맞춘 값이다(1.5 × 24/20) */
function FlipH() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m3 7 5 5-5 5V7" /><path d="m21 7-5 5 5 5V7" /><path d="M12 20V4" />
    </svg>
  );
}
const ICON_NAMES = { edit: 'Pencil', eraser: 'Eraser', layerUp: 'LayersArrowUp', layerDown: 'LayersArrowDown', copy: 'Copy', trash: 'Trash2' };

export function BoxBar({ actions, onAction, at, label }) {
  return (
    <div className={styles.bar} role="toolbar" aria-label={label} data-obox-bar=""
      style={{ transform: `translate(${at.x}px, ${at.y}px)` }}>
      {actions.map((a) => (
        <button key={a.id} type="button" className={styles.btn} aria-label={a.label} title={a.label}
          disabled={!!a.disabled} onClick={() => onAction && onAction(a.id)}>
          {a.icon === 'flip' ? <FlipH /> : <Icon name={ICON_NAMES[a.icon]} size="sm" />}
        </button>
      ))}
    </div>
  );
}
