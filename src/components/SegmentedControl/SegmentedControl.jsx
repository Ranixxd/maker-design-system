import styles from './SegmentedControl.module.css';

export default function SegmentedControl({
  items = [],
  value,
  onChange,
  label,
  size = 'md',
  width = 'fixed',
  className,
  ...props
}) {
  return (
    <div className={[styles.root, size === 'sm' && styles.sm, width === 'auto' && styles.auto, className].filter(Boolean).join(' ')} role="tablist" aria-label={label} {...props}>
      {items.map((it) => {
        const on = it.value === value;
        return (
          <button
            key={it.value}
            type="button"
            role="tab"
            aria-selected={on}
            id={it.id}
            className={[size === 'sm' ? 'text-label-sm' : 'text-label-md', styles.item, on && styles.on].filter(Boolean).join(' ')}
            onClick={() => { if (!on && onChange) onChange(it.value); }}
          >
            {it.label}
          </button>
        );
      })}
    </div>
  );
}
