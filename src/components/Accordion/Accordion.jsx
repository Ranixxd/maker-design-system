import { useId, useState } from 'react';
import styles from './Accordion.module.css';

export default function Accordion({
  title,
  children,
  open,
  onToggle,
  defaultOpen = false,
  className,
  ...props
}) {
  const [inner, setInner] = useState(defaultOpen);
  const isOpen = open === undefined ? inner : open;
  const id = useId();

  const toggle = () => {
    if (onToggle) onToggle(!isOpen);
    if (open === undefined) setInner(!isOpen);
  };

  return (
    <div className={[styles.item, className].filter(Boolean).join(' ')} {...props}>
      <button type="button" className={`text-heading-xs ${styles.head}`} aria-expanded={isOpen} aria-controls={id} onClick={toggle}>
        <span className={styles.title}>{title}</span>
        <span className={[styles.icon, isOpen && styles.on].filter(Boolean).join(' ')} aria-hidden="true" />
      </button>
      <div className={`text-body-md ${styles.body}`} id={id} hidden={!isOpen}>{children}</div>
    </div>
  );
}
