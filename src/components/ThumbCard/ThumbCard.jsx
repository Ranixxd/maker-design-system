import styles from './ThumbCard.module.css';

export default function ThumbCard({ children, caption, trailing, size = 120, label, onClick, className, ...props }) {
  return (
    <div className={[styles.card, className].filter(Boolean).join(' ')} style={{ width: size }} {...props}>
      <button type="button" className={styles.frame} style={{ height: size }} aria-label={label} onClick={onClick}>
        {children}
      </button>
      <div className={styles.foot}>
        <span className={`text-label-sm ${styles.caption}`}>{caption}</span>
        {trailing && <span className={styles.trailing}>{trailing}</span>}
      </div>
    </div>
  );
}
