import { useCallback, useEffect, useRef, useState } from 'react';
import EditFab from '../EditFab/EditFab';
import styles from './Carousel.module.css';

export default function Carousel({
  className,
  rootClassName,
  prevLabel = '이전',
  nextLabel = '다음',
  children,
  ...props
}) {
  const ref = useRef(null);
  const [edge, setEdge] = useState({ prev: false, next: false });

  const measure = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    /* 1px 이하는 반올림 오차로 본다 */
    const next = { prev: el.scrollLeft > 1, next: el.scrollLeft < max - 1 };
    setEdge((e) => (e.prev === next.prev && e.next === next.next ? e : next));
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    /* ResizeObserver는 자식 수 변화를 못 잡아 항목이 늘거나 줄 때도 다시 잰다 */
    const mo = new MutationObserver(measure);
    mo.observe(el, { childList: true, subtree: false });
    return () => { ro.disconnect(); mo.disconnect(); };
  }, [measure]);

  /* 목표 위치를 스크롤 범위 안으로 자른다. 범위를 넘는 값을 주면 scroll-snap이 맨 앞으로 되돌린다 */
  const go = (dir) => {
    const el = ref.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    const left = Math.max(0, Math.min(max, el.scrollLeft + dir * el.clientWidth * 0.8));
    el.scrollTo({ left, behavior: 'smooth' });
  };

  return (
    <div className={[styles.root, rootClassName].filter(Boolean).join(' ')}>
      <div ref={ref} className={className} onScroll={measure} {...props}>{children}</div>
      {edge.prev && <EditFab icon="ArrowLeft" label={prevLabel} className={`${styles.arrow} ${styles.prev}`} onClick={() => go(-1)} />}
      {edge.next && <EditFab icon="ArrowRight" label={nextLabel} className={`${styles.arrow} ${styles.next}`} onClick={() => go(1)} />}
    </div>
  );
}
