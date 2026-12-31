import { useRef } from 'react';
import { useOverlayRect, placeBar, BoxBar, clamp, el } from '../ObjectBox/boxOverlay.jsx';
import styles from './CropBox.module.css';

/* 화면 px 단위(캔버스 단위가 아니다) */
export const CROP_LINE = 1.5;
export const CROP_HANDLE = { len: 28, thick: 6 };

export default function CropBox({
  canvas,
  stage,
  frame,
  box,
  handles = true,
  actions = [],
  onAction,
  barSide = 'below',
  dragging = false,
  radius,
  barLabel = '자르기',
  className,
}) {
  const ref = useRef(null);
  const g = useOverlayRect(ref, canvas, stage);
  const cls = [styles.box, className].filter(Boolean).join(' ');
  const pos = g ? { left: g.l, top: g.t, width: g.w, height: g.h } : { display: 'none' };
  if (!g || !box) return <div ref={ref} className={cls} style={pos} hidden />;

  const cv = el(canvas);
  const round = radius != null ? radius : (cv ? getComputedStyle(cv).borderTopLeftRadius : 0);
  const k = g.w / (frame || g.w);
  const x = box.x * k, y = box.y * k, w = box.w * k, h = box.h * k;
  const half = CROP_LINE / 2;
  const { len: L, thick: T } = CROP_HANDLE;
  const hs = handles ? [
    [x + w / 2 - L / 2, y - T, L, T],
    [x + w / 2 - L / 2, y + h, L, T],
    [x - T, y + h / 2 - L / 2, T, L],
    [x + w, y + h / 2 - L / 2, T, L],
  ] : [];

  /* 툴바 기준 영역은 핸들까지 포함하고, stage 밖으로 나간 부분은 뺀다 */
  let bar = null;
  if (!dragging && actions.length) {
    const pad = handles ? T : 0;
    const l = clamp(x, g.bl, g.br), r = clamp(x + w, g.bl, g.br);
    const t = clamp(y - pad, g.bt, g.bb), b = clamp(y + h + pad, g.bt, g.bb);
    bar = placeBar({ l, t, r, b }, g, actions.length, barSide);
  }

  return (
    <div ref={ref} className={cls} style={pos}>
      {/* 스크림만 캔버스 radius로 클리핑한다. 캔버스 밖 핸들이 잘리지 않게 SVG를 나눈다 */}
      <div className={styles.dimWrap} style={{ borderRadius: round }}>
        <svg className={styles.svg}>
          <path className={styles.dim} fillRule="evenodd"
            d={`M0 0H${g.w}V${g.h}H0Z M${x} ${y}H${x + w}V${y + h}H${x}Z`} />
        </svg>
      </div>
      <svg className={styles.svg}>
        <rect className={styles.line} x={x + half} y={y + half} width={Math.max(0, w - CROP_LINE)} height={Math.max(0, h - CROP_LINE)} />
        {hs.map(([hx, hy, hw, hh], i) => <rect key={i} className={styles.handle} x={hx} y={hy} width={hw} height={hh} />)}
      </svg>
      {bar && <BoxBar actions={actions} onAction={onAction} at={bar} label={barLabel} />}
    </div>
  );
}
