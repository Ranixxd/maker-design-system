import { useEffect, useRef } from 'react';
import IconButton from '../IconButton/IconButton';
import styles from './Drawer.module.css';

export default function Drawer({
  open,
  onClose,
  side = 'left',
  label = '메뉴',
  closeLabel = '닫기',
  showClose = false,
  children,
  className,
}) {
  const panelRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => { if (e.key === 'Escape') onClose?.(); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  useEffect(() => {
    if (!open) return;
    const before = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = before; };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const first = panelRef.current?.querySelector(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    (first || panelRef.current)?.focus?.();
  }, [open]);

  if (!open) return null;

  return (
    <div className={styles.root} data-side={side}>
      <div className={styles.scrim} onClick={onClose} aria-hidden="true" />
      <nav
        ref={panelRef}
        className={[styles.panel, className].filter(Boolean).join(' ')}
        aria-label={label}
        tabIndex={-1}
      >
        {showClose && (
          <div className={styles.closeRow}>
            <IconButton icon="X" aria-label={closeLabel} onClick={onClose} />
          </div>
        )}
        {children}
      </nav>
    </div>
  );
}
