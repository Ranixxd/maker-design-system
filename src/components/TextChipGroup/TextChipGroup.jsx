import { Fragment } from 'react';
import styles from './TextChipGroup.module.css';

export default function TextChipGroup({
  items,
  value,
  onChange,
  inset = 'var(--spacing-4)',
  disabled = false,
  label,
  className,
  ...props
}) {
  return (
    <div role="group" aria-label={label} data-mds="text-chip-group"
      className={[styles.line, className].filter(Boolean).join(' ')}
      style={{ '--text-chip-inset': typeof inset === 'number' ? `${inset}px` : inset }}
      {...props}>
      {items.map((it, i) => {
        const on = value === it.value;
        return (
          <Fragment key={it.value}>
            {i > 0 && <span className={`text-label-sm ${styles.dot}`} aria-hidden="true">·</span>}
            <button type="button" aria-pressed={on} disabled={disabled}
              className={[styles.item, on && styles.on].filter(Boolean).join(' ')}
              onClick={() => onChange(it.value)}>
              <span className="text-label-sm">{it.label}</span>
            </button>
          </Fragment>
        );
      })}
    </div>
  );
}
