import Button from '../Button/index.js';
import styles from './BottomCta.module.css';

export default function BottomCta({ like, children, position = 'fixed', width = 488, gutter = 16, className }) {
  return (
    <div className={[styles.bar, styles[position], className].filter(Boolean).join(' ')}
      style={{ '--bottom-cta-width': width + 'px', '--bottom-cta-gutter': gutter + 'px' }}>
      <div className={styles.inner}>
        {like && (
          <Button ref={like.ref} variant="neutral" className={styles.like}
            aria-label={like.label ?? '좋아요'} aria-pressed={!!like.pressed} onClick={like.onClick}>{like.icon}</Button>
        )}
        {children}
      </div>
    </div>
  );
}
