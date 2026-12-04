import styles from './SelectGrid.module.css';

export function SelectGrid({ columns = 3, label, className, children, ...props }) {
  return (
    <div role="group" aria-label={label} className={[styles.grid, className].filter(Boolean).join(' ')}
      style={{ '--select-grid-columns': columns }} {...props}>
      {children}
    </div>
  );
}

export function SelectGridItem({ selected = false, label, ratio, order, className, style, children, ...props }) {
  return (
    <button type="button" aria-pressed={selected} aria-label={order ? `${label}, ${order}번째` : label}
      className={['text-label-lg', styles.item, ratio && styles.ratio, className].filter(Boolean).join(' ')}
      style={ratio ? { aspectRatio: String(ratio), ...style } : style} {...props}>
      {children}
      {!!order && <span className={`text-label-sm ${styles.order}`} aria-hidden="true">{order}</span>}
    </button>
  );
}
