import { BOX_CORNERS, HANDLE_HIT, MIN_SIZE, SNAP, boxToWorld, canOf, handlePoints, snapAngle } from './objectGeometry.js';

/* 포인터 위치의 핸들. { type: 'rotate' } | { type: 'resize', corner } | null */
export function handleAt(o, c, p, unit) {
  if (!c.handles) return null;
  const { corners, rot } = handlePoints(o, unit);
  const dist = (q) => Math.hypot(p.x - q.x, p.y - q.y) / unit;
  if (c.rotate && dist(rot) <= HANDLE_HIT) return { type: 'rotate' };
  if (!c.resize) return null;
  /* 작은 개체는 핸들 터치 영역이 겹쳐 가장 가까운 모서리를 고른다 */
  let best = -1, bd = Infinity;
  corners.forEach((q, i) => { const d = dist(q); if (d < bd) { bd = d; best = i; } });
  return best >= 0 && bd <= HANDLE_HIT ? { type: 'resize', corner: best } : null;
}

/* 모서리 핸들 커서. 회전된 박스에서도 드래그 방향에 맞춘다 */
function cornerCursor(o, i) {
  const [sx, sy] = BOX_CORNERS[i];
  const q = boxToWorld(o, sx, sy);
  const a = Math.atan2(q.y - o.y, q.x - o.x);
  const m = ((a % Math.PI) + Math.PI) % Math.PI;
  return m < Math.PI / 2 ? 'nwse-resize' : 'nesw-resize';
}

export function createObjectDrag(board, surfaces) {
  const ptrs = new Map();
  let drag = null;
  let guide = null;
  const can = (key) => canOf(board.can ? board.can(key) : null);
  const changed = () => { if (board.changed) board.changed(); };
  const on = () => !board.enabled || board.enabled();

  function startMove(key, p) {
    const o = board.get(key);
    drag = can(key).move ? { mode: 'move', key, sx: p.x, sy: p.y, x0: o.x, y0: o.y } : { mode: 'hold', key };
  }

  function startPinch() {
    const key = board.selected();
    if (key == null) return;
    const [a, b] = [...ptrs.values()];
    const o = board.get(key);
    guide = null;
    drag = { mode: 'pinch', key, d0: Math.max(1e-6, Math.hypot(b.x - a.x, b.y - a.y)), a0: Math.atan2(b.y - a.y, b.x - a.x),
      rot0: o.rot || 0, start: board.begin(key) };
  }

  function startHandle(key, h, p) {
    const o = board.get(key), c = can(key);
    if (h.type === 'rotate') {
      drag = { mode: 'rotate', key, grab: Math.atan2(p.y - o.y, p.x - o.x) - (o.rot || 0) };
      return;
    }
    const [sx, sy] = BOX_CORNERS[h.corner], hw = o.w / 2, hh = o.h / 2;
    const center = c.anchor === 'center';
    const a = center ? { x: o.x, y: o.y } : boxToWorld(o, -sx * hw, -sy * hh);
    const k = boxToWorld(o, sx * hw, sy * hh);
    drag = { mode: 'resize', key, ox: a.x, oy: a.y, dx: k.x - a.x, dy: k.y - a.y, sx: p.x, sy: p.y,
      w0: o.w, h0: o.h, center, start: board.begin(key) };
  }

  function down(e) {
    /* 툴바와 캔버스 주변의 버튼·스위치(EditFrame below 등)는 드래그로 가로채지 않는다 */
    if (e.target.closest && e.target.closest('button, label, input, [data-obox-bar]')) return;
    if (ptrs.size >= 2) return;
    e.preventDefault();
    try { e.currentTarget.setPointerCapture(e.pointerId); } catch (_) { /* 캡처 실패는 무시한다 */ }
    const p = board.toPt(e);
    ptrs.set(e.pointerId, p);
    if (ptrs.size === 2) { startPinch(); changed(); return; }
    const sel = board.selected();
    if (sel != null) {
      const h = handleAt(board.get(sel), can(sel), p, board.unit());
      if (h) { startHandle(sel, h, p); changed(); return; }
    }
    const hit = board.anyMove && sel != null ? sel : board.hit(p);
    if (hit !== sel) board.select(hit);
    drag = null;
    if (hit != null) startMove(hit, p);
    changed();
  }

  function hover(e) {
    if (e.pointerType !== 'mouse') return;
    const sel = board.selected();
    let cur = '';
    if (sel != null) {
      const o = board.get(sel);
      const h = handleAt(o, can(sel), board.toPt(e), board.unit());
      if (h) cur = h.type === 'rotate' ? 'grab' : cornerCursor(o, h.corner);
    }
    e.currentTarget.style.cursor = cur;
  }

  function move(e) {
    if (!ptrs.has(e.pointerId)) { if (on()) hover(e); return; }
    e.preventDefault();
    const p = board.toPt(e);
    ptrs.set(e.pointerId, p);
    const d = drag;
    if (!d) return;
    const u = board.unit();
    if (d.mode === 'pinch') {
      if (ptrs.size < 2) return;
      const [a, b] = [...ptrs.values()];
      const c = can(d.key);
      if (c.resize) board.scale(d.key, Math.hypot(b.x - a.x, b.y - a.y) / d.d0, d.start);
      if (c.rotate) board.turn(d.key, snapAngle(d.rot0 + Math.atan2(b.y - a.y, b.x - a.x) - d.a0));
    } else if (d.mode === 'move') {
      let x = d.x0 + (p.x - d.sx), y = d.y0 + (p.y - d.sy);
      const ctr = board.center ? board.center() : null;
      if (ctr) {
        const t = SNAP * u, gx = Math.abs(x - ctr.x) < t, gy = Math.abs(y - ctr.y) < t;
        if (gx) x = ctr.x;
        if (gy) y = ctr.y;
        guide = gx || gy ? { x: gx, y: gy } : null;
      }
      board.place(d.key, x, y);
    } else if (d.mode === 'rotate') {
      const o = board.get(d.key);
      board.turn(d.key, snapAngle(Math.atan2(p.y - o.y, p.x - o.x) - d.grab));
    } else if (d.mode === 'resize') {
      const len = Math.max(1e-6, Math.hypot(d.dx, d.dy)), ux = d.dx / len, uy = d.dy / len;
      const d0 = Math.max(u, (d.sx - d.ox) * ux + (d.sy - d.oy) * uy);
      const m = (board.minSize || MIN_SIZE) * u;
      const want = Math.max(m / d.w0, m / d.h0, ((p.x - d.ox) * ux + (p.y - d.oy) * uy) / d0);
      const k = board.scale(d.key, want, d.start);
      if (!d.center) board.place(d.key, d.ox + d.dx * k / 2, d.oy + d.dy * k / 2);
    }
    changed();
  }

  function up(e) {
    if (!ptrs.has(e.pointerId)) return;
    ptrs.delete(e.pointerId);
    guide = null;
    if (ptrs.size === 1 && drag && drag.mode === 'pinch') {
      startMove(drag.key, [...ptrs.values()][0]);
    } else if (ptrs.size === 0) {
      drag = null;
    }
    changed();
  }

  /* 포인터 하나를 한 번만 처리한다. 안쪽 surface에서 버블링된 이벤트는 바깥 surface에서 버린다 */
  const inner = (e) => surfaces.some((s) => s !== e.currentTarget && e.currentTarget.contains(s) && s.contains(e.target));
  const onDown = (e) => { if (on() && !inner(e)) down(e); };
  const onMove = (e) => { if (!inner(e)) move(e); };
  const onUp = (e) => { if (!inner(e)) up(e); };
  for (const s of surfaces) {
    s.style.touchAction = 'none';
    s.addEventListener('pointerdown', onDown, { passive: false });
    s.addEventListener('pointermove', onMove, { passive: false });
    s.addEventListener('pointerup', onUp);
    s.addEventListener('pointercancel', onUp);
  }

  return {
    dragging: () => !!drag && drag.mode !== 'hold' && ptrs.size > 0,
    guide: () => guide,
    destroy() {
      for (const s of surfaces) {
        s.removeEventListener('pointerdown', onDown);
        s.removeEventListener('pointermove', onMove);
        s.removeEventListener('pointerup', onUp);
        s.removeEventListener('pointercancel', onUp);
        s.style.touchAction = '';
        s.style.cursor = '';
      }
    },
  };
}
