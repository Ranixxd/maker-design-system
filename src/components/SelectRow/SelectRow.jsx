import styles from './SelectRow.module.css';

export default function SelectRow({ leading, label, align = 'start', columns, className, children, ...props }) {
  return (
    <div role="group" aria-label={label}
      className={[styles.line, align === 'center' && styles.center, columns && styles.grid, className].filter(Boolean).join(' ')}
      style={columns ? { '--select-row-columns': columns } : undefined} {...props}>
      {!columns && leading}
      <div className={styles.scroll}>{columns ? leading : null}{children}</div>
    </div>
  );
}
