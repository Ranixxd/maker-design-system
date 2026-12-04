import Button from '../Button/Button';
import styles from './EmptyState.module.css';

export default function EmptyState({ description, action, className, ...props }) {
  const { label, ...buttonProps } = action || {};
  return (
    <div className={[styles.root, className].filter(Boolean).join(' ')} {...props}>
      <p className={`text-body-md ${styles.description}`}>{description}</p>
      {action && (
        <Button variant="secondary" size="sm" {...buttonProps}>{label}</Button>
      )}
    </div>
  );
}
