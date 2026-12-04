import { useEffect, useRef, useState } from 'react';
import { createObjectDrag } from './objectDrag.js';

export default function useObjectDrag(board, { canvas, stage, frame, enabled = true }) {
  const live = useRef({ board, canvas, frame, enabled });
  live.current = { board, canvas, frame, enabled };
  const [state, setState] = useState({ dragging: false, guide: null });

  useEffect(() => {
    if (!canvas) return undefined;
    const rect = () => live.current.canvas.getBoundingClientRect();
    const scale = () => { const r = rect(); return r.width ? (live.current.frame || r.width) / r.width : 1; };
    const B = () => live.current.board;
    let d = null;
    const proxy = {
      toPt: (e) => {
        if (B().toPt) return B().toPt(e);
        const r = rect(), s = scale();
        return { x: (e.clientX - r.left) * s, y: (e.clientY - r.top) * s };
      },
      unit: () => (B().unit ? B().unit() : scale()),
      hit: (p) => B().hit(p),
      selected: () => B().selected(),
      select: (k) => B().select(k),
      get: (k) => B().get(k),
      can: (k) => (B().can ? B().can(k) : null),
      begin: (k) => (B().begin ? B().begin(k) : null),
      place: (k, x, y) => B().place(k, x, y),
      turn: (k, r) => B().turn && B().turn(k, r),
      scale: (k, m, st) => (B().scale ? B().scale(k, m, st) : 1),
      center: () => (B().center ? B().center() : null),
      get anyMove() { return !!B().anyMove; },
      get minSize() { return B().minSize; },
      enabled: () => live.current.enabled,
      changed: () => {
        if (!d) return;
        const dragging = d.dragging(), g = d.guide();
        setState((s) => (s.dragging === dragging && sameGuide(s.guide, g) ? s : { dragging, guide: g }));
        if (B().changed) B().changed();
      },
    };
    d = createObjectDrag(proxy, [stage || canvas]);
    return () => { d.destroy(); d = null; };
  }, [canvas, stage]);

  return { canvas, stage, frame, ...state };
}

const sameGuide = (a, b) => (!a && !b) || (a && b && a.x === b.x && a.y === b.y);
