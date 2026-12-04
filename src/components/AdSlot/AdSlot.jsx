import styles from './AdSlot.module.css';

export default function AdSlot({ src, height = 100, label, title = '광고', eager = false, className, ...props }) {
  return (
    <aside className={[styles.slot, className].filter(Boolean).join(' ')} aria-label={title} {...props}>
      {label && <p className={[styles.label, 'text-body-xs'].join(' ')}>{label}</p>}
      <div className={styles.frame} style={{ height }}>
        {src && (
          <iframe
            className={styles.iframe}
            src={src}
            title={title}
            loading={eager ? 'eager' : 'lazy'}
            referrerPolicy="unsafe-url"
            scrolling="no"
          />
        )}
      </div>
    </aside>
  );
}
