import styles from './ListBox.module.css';

export default function ListBox({ className, children, ...props }) {
  return (
    <div role="list" className={[styles.box, className].filter(Boolean).join(' ')} {...props}>
      {children}
    </div>
  );
}

export function ListBoxItem({ label, sub, trailing, onClick, className, ...props }) {
  return (
    <div role="listitem" className={[styles.row, className].filter(Boolean).join(' ')}>
      <button type="button" className={styles.main} onClick={onClick} {...props}>
        <span className="text-label-md">{label}</span>
        {sub !== undefined && <span className={`text-label-sm ${styles.sub}`}>{sub}</span>}
      </button>
      {trailing !== undefined && <span className={styles.trailing}>{trailing}</span>}
    </div>
  );
}
