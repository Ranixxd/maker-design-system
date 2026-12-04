import Icon from '../Icon/Icon';
import styles from './ToolButton.module.css';

export default function ToolButton({
  icon,
  iconNode,
  label,
  active = false,
  wide = false,
  className,
  ...props
}) {
  return (
    <button
      type="button"
      className={[styles.btn, active && styles.on, wide && styles.wide, className].filter(Boolean).join(' ')}
      aria-pressed={active}
      {...props}
    >
      <span className={styles.icon}>{iconNode || (icon && <Icon name={icon} size="md" />)}</span>
      <span className={`text-label-sm ${styles.label}`}>{label}</span>
    </button>
  );
}
