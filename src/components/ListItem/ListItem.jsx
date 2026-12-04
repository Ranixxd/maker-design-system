import Icon from '../Icon/Icon';
import styles from './ListItem.module.css';

export default function ListItem({
  variant = 'normal',
  size = 'md',
  icon,
  label,
  sub,
  trailing,
  media,
  onClick,
  href,
  className,
  ...props
}) {
  const Tag = href ? 'a' : onClick ? 'button' : 'div';
  return (
    <Tag
      type={!href && onClick ? 'button' : undefined}
      href={href}
      className={[styles.item, styles[variant], size === 'sm' && styles.sm, className].filter(Boolean).join(' ')}
      onClick={onClick}
      {...props}
    >
      {icon && <span className={styles.leading}>{icon}</span>}
      <span className={styles.content}>
        <span className={styles.label}>{label}</span>
        {sub && <span className={styles.sub}>{sub}</span>}
      </span>
      {media && <span className={styles.media}>{media}</span>}
      {trailing !== undefined && (
        <span className={styles.trailing}>
          {trailing === 'chevron' ? <Icon name="ChevronRight" size="sm" /> : trailing}
        </span>
      )}
    </Tag>
  );
}
