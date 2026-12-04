import Button from '../Button/Button';
import IconButton from '../IconButton/IconButton';
import styles from './Title.module.css';

const TEXT = { lg: 'text-heading-md', md: 'text-heading-sm', sm: 'text-heading-xs' };

export default function Title({
  children,
  size = 'md',
  align = 'start',
  as: Tag = 'h2',
  icon,
  action,
  description,
  className,
  ...props
}) {
  const { label: actionLabel, ...actionProps } = action || {};
  const small = size === 'sm';
  return (
    <div className={[styles.root, styles[align], className].filter(Boolean).join(' ')} {...props}>
      <div className={styles.row}>
        <span className={styles.heading}>
          <Tag className={`${TEXT[size] || TEXT.md} ${styles.text}`}>{children}</Tag>
          {(icon || action) && (
            <span className={styles.aside}>
              {icon && (
                <IconButton size={small ? 'sm' : 'md'} variant="neutral-weak" {...icon}
                  className={`${styles.icon} ${small ? styles.iconSm : styles.iconMd}`} />
              )}
              {action && (
                <Button variant="secondary" size="sm" {...actionProps} className={styles.action}>{actionLabel}</Button>
              )}
            </span>
          )}
        </span>
      </div>
      {description && <p className={`text-body-sm ${styles.description}`}>{description}</p>}
    </div>
  );
}
