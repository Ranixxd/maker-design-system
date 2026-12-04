import Icon from '../Icon/Icon';
import styles from './CornerButton.module.css';

export default function CornerButton({
  icon = 'X',
  label,
  className,
  ...props
}) {
  return (
    <button type="button" aria-label={label} className={[styles.btn, className].filter(Boolean).join(' ')} {...props}>
      <Icon name={icon} size="sm" strokeWidth={2} className={styles.icon} />
    </button>
  );
}
