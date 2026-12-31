import { useRef } from 'react';
import { DOT_R, LINE, canOf, handlePoints } from './objectGeometry.js';
import styles from './ObjectBox.module.css';
import { useOverlayRect, placeBar, BoxBar, clamp } from './boxOverlay.jsx';

/* 선택 박스 선·핸들·회전 핸들 선·가운데 점선은 SVG 하나에 그린다.
   핸들을 CSS border로 그리면 디바이스 픽셀 반올림 때문에 박스 선과 굵기가 달라 보인다 */

export default function ObjectBox({
  canvas,
  stage,
  frame,
  obj,
  can,
  actions = [],
  onAction,
  barSide = 'below',
  dragging = false,
  guide = null,
  barLabel = '고른 개체',
  className,
}) {
  const ref = useRef(null);
  const g = useOverlayRect(ref, canvas, stage);

  const pos = g ? { left: g.l, top: g.t, width: g.w, height: g.h } : { display: 'none' };
  if (!g || (!obj && !guide)) return <div ref={ref} className={[styles.box, className].filter(Boolean).join(' ')} style={pos} hidden />;

  const k = g.w / (frame || g.w);
  const lines = (
    <>
      {guide?.x && <line className={styles.guide} x1={g.w / 2} y1={0} x2={g.w / 2} y2={g.h} />}
      {guide?.y && <line className={styles.guide} x1={0} y1={g.h / 2} x2={g.w} y2={g.h / 2} />}
    </>
  );
  if (!obj) {
    return (
      <div ref={ref} className={[styles.box, className].filter(Boolean).join(' ')} style={pos}>
        <svg className={styles.svg}>{lines}</svg>
      </div>
    );
  }

  const c = canOf(can);
  const px = (p) => ({ x: p.x * k, y: p.y * k });
  const hp = handlePoints(obj, 1 / k);
  const pts = hp.corners.map(px), tp = px(hp.top), rp = px(hp.rot);
  const showCorners = c.handles && c.resize;
  const showRot = c.handles && c.rotate;
  const dots = (showCorners ? pts : []).concat(showRot ? [rp] : []);

  let bar = null;
  if (!dragging && actions.length) {
    const vis = (showRot ? [...pts, rp] : pts).map((p) => ({ x: clamp(p.x, g.bl, g.br), y: clamp(p.y, g.bt, g.bb) }));
    const l = Math.min(...vis.map((p) => p.x)), r = Math.max(...vis.map((p) => p.x));
    const t = Math.min(...vis.map((p) => p.y)) - DOT_R, b = Math.max(...vis.map((p) => p.y)) + DOT_R;
    bar = placeBar({ l, t, r, b }, g, actions.length, barSide);
  }

  return (
    <div ref={ref} className={[styles.box, className].filter(Boolean).join(' ')} style={pos}>
      <svg className={styles.svg}>
        {lines}
        <polygon className={styles.line} points={pts.map((p) => `${p.x},${p.y}`).join(' ')} />
        {showRot && <line className={styles.line} x1={tp.x} y1={tp.y} x2={rp.x} y2={rp.y} />}
        {dots.map((p, i) => <circle key={i} className={styles.dot} cx={p.x} cy={p.y} r={DOT_R - LINE / 2} />)}
      </svg>
      {bar && <BoxBar actions={actions} onAction={onAction} at={bar} label={barLabel} />}
    </div>
  );
}
