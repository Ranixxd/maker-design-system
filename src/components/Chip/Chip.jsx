import Icon from '../Icon/Icon';
import styles from './Chip.module.css';

export default function Chip({
  children,
  selected = false,
  leading,
  swatch,
  onRemove,
  removeLabel,
  className,
  ...props
}) {
  const chip = (
    <button
      type="button"
      className={[styles.chip, selected && styles.on, onRemove && styles.withRemove, onRemove ? null : className].filter(Boolean).join(' ')}
      aria-pressed={selected}
      {...props}
    >
      {swatch && <span className={styles.swatch} style={{ background: swatch }} aria-hidden="true" />}
      {leading && <span className={styles.leading}>{leading}</span>}
      <span className={`text-label-sm ${styles.label}`}>{children}</span>
    </button>
  );
  if (!onRemove) return chip;
  /* button 안에 button을 둘 수 없어 칩과 × 버튼을 래퍼에 나란히 두고 ×를 absolute로 칩 위에 얹는다 */
  return (
    <span className={[styles.removable, className].filter(Boolean).join(' ')}>
      {chip}
      <button type="button" className={styles.remove} aria-label={removeLabel} onClick={onRemove}>
        <Icon name="X" size="sm" strokeWidth={2} className={styles.removeIcon} />
      </button>
    </span>
  );
}
