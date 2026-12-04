import Chip from '../Chip/Chip';
import styles from './ChipGroup.module.css';

export default function ChipGroup({
  items,
  value,
  onChange,
  allowEmpty = false,
  inset = 'var(--spacing-4)',
  disabled = false,
  label,
  className,
  ...props
}) {
  return (
    <div role="group" aria-label={label}
      className={[styles.line, className].filter(Boolean).join(' ')}
      style={{ '--chip-group-inset': typeof inset === 'number' ? `${inset}px` : inset }}
      {...props}>
      {items.map((it) => {
        const on = value === it.value;
        return (
          <Chip key={it.value} selected={on} disabled={disabled}
            onClick={() => onChange(on && allowEmpty ? null : it.value)}>
            {it.label}
          </Chip>
        );
      })}
    </div>
  );
}
