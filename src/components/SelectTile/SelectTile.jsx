import { forwardRef } from 'react';
import styles from './SelectTile.module.css';

/* forwardRef: Popover의 trigger로 쓸 수 있게 DOM 버튼에 ref를 건다 */
const SelectTile = forwardRef(function SelectTile({
  selected = false,
  size = 'md',
  label,
  showLabel = false,
  fill,
  className,
  children,
  ...props
}, ref) {
  const rainbow = fill === 'rainbow';
  const clear = fill === 'transparent';
  return (
    <button
      ref={ref}
      type="button"
      className={[styles.tile, showLabel && styles.labeled, className].filter(Boolean).join(' ')}
      aria-pressed={selected}
      aria-label={showLabel ? undefined : label}
      {...props}
    >
      <span className={[styles.box, styles[size], fill && styles.filled, rainbow && styles.fillRainbow, clear && styles.fillClear, selected && styles.on].filter(Boolean).join(' ')}
        style={fill && !rainbow && !clear ? { background: fill } : undefined}>{children}</span>
      {showLabel && <span className={`text-label-xs ${styles.label}`}>{label}</span>}
    </button>
  );
});

export default SelectTile;

export const tileFillClass = styles.fill;

export const tileCoverClass = styles.cover;
