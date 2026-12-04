import { useState } from 'react';
import styles from './Disclosure.module.css';

/* details/summary로 만들어 키보드·스크린 리더 지원을 브라우저에 맡긴다 */
export default function Disclosure({
  title,
  children,
  open,
  onToggle,
  defaultOpen = false,
  full = false,
  className,
  ...props
}) {
  const [inner, setInner] = useState(defaultOpen);
  const controlled = open !== undefined;
  const isOpen = controlled ? open : inner;

  const toggle = (e) => {
    e.preventDefault();
    if (onToggle) onToggle(!isOpen);
    if (!controlled) setInner(!isOpen);
  };

  return (
    <details className={[styles.item, full && styles.full, className].filter(Boolean).join(' ')} open={isOpen} {...props}>
      <summary className={`text-label-sm ${styles.label}`} onClick={toggle}>{title}</summary>
      <div className={`text-body-sm ${styles.body}`}>{children}</div>
    </details>
  );
}
