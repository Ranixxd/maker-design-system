import { useLayoutEffect, useRef } from 'react';
import styles from './TopNav.module.css';

export default function TopNav({ label, logo, trailing, className, children, ...props }) {
  const navRef = useRef(null);
  const listRef = useRef(null);
  const shownRef = useRef(null);

  /* 의존성 배열이 없다. 현재 항목은 children 안에 있어 렌더마다 DOM에서 확인하고, 바뀐 때만 스크롤한다 */
  useLayoutEffect(() => {
    const nav = navRef.current;
    const current = nav.querySelector('[aria-current="page"]');
    if (current === shownRef.current) return;
    shownRef.current = current;
    if (!current) return;
    /* scrollIntoView는 페이지 세로 스크롤까지 옮긴다. 이웃 항목이 있는 쪽은 흐린 끝만큼 더 민다 */
    const fade = parseFloat(getComputedStyle(nav).getPropertyValue('--fade'));
    const box = nav.getBoundingClientRect();
    const item = current.getBoundingClientRect();
    const right = item.right - box.right + (current.nextElementSibling ? fade : 0);
    const left = item.left - box.left - (current.previousElementSibling ? fade : 0);
    if (left < 0) nav.scrollLeft += left;
    else if (right > 0) nav.scrollLeft += Math.min(right, left);
  });

  useLayoutEffect(() => {
    const nav = navRef.current;
    const mark = () => {
      nav.toggleAttribute('data-more-start', nav.scrollLeft > 1);
      nav.toggleAttribute('data-more-end', nav.scrollWidth - nav.clientWidth - nav.scrollLeft > 1);
    };
    mark();
    nav.addEventListener('scroll', mark, { passive: true });
    /* 웹폰트가 늦게 적용되면 nav 너비는 그대로인데 목록 너비만 바뀐다 */
    const observer = new ResizeObserver(mark);
    observer.observe(nav);
    observer.observe(listRef.current);
    return () => {
      nav.removeEventListener('scroll', mark);
      observer.disconnect();
    };
  }, []);

  return (
    <header className={[styles.root, className].filter(Boolean).join(' ')} {...props}>
      {logo && <div className={styles.logo}>{logo}</div>}
      <nav ref={navRef} className={styles.nav} aria-label={label}>
        <div ref={listRef} className={styles.list}>{children}</div>
      </nav>
      {trailing && <div className={styles.trailing}>{trailing}</div>}
    </header>
  );
}

export function TopNavItem({ current = false, leading, className, children, ...props }) {
  return (
    <a className={['text-label-sm', styles.item, className].filter(Boolean).join(' ')}
      aria-current={current ? 'page' : undefined} {...props}>
      {leading && <span className={styles.leading} aria-hidden="true">{leading}</span>}
      {children}
    </a>
  );
}
