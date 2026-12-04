import Icon from '../Icon/Icon';
import Spinner from '../Spinner/Spinner';
import styles from './EditFab.module.css';

export default function EditFab({
  icon,
  iconNode,
  label,
  showLabel = false,
  loading = false,
  className,
  disabled,
  ...props
}) {
  const textOnly = showLabel && !icon && !iconNode;
  return (
    <button
      type="button"
      className={[styles.fab, showLabel && styles.labeled, textOnly && styles.textOnly, loading && styles.loading, className].filter(Boolean).join(' ')}
      aria-label={label}
      title={showLabel ? undefined : label}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...props}
    >
      {iconNode || (icon && <Icon name={icon} size="sm" strokeWidth={2} className={styles.icon} />)}
      {showLabel && <span className={`text-label-xs ${styles.text}`} aria-hidden="true">{label}</span>}
      {loading && <Spinner size="sm" className={styles.spinner} />}
    </button>
  );
}
