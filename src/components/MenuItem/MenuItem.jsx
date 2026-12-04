import styles from './MenuItem.module.css';

export default function MenuItem({
  label,
  sub,
  leading,
  variant = 'normal',
  size = 'md',
  trailing,
  href,
  className,
  ...props
}) {
  const Tag = href ? 'a' : 'button';
  return (
    <Tag
      type={href ? undefined : 'button'}
      href={href}
      className={[styles.item, styles[variant], styles[size], className].filter(Boolean).join(' ')}
      {...props}
    >
      {leading && <span className={styles.leading}>{leading}</span>}
      <span className={styles.text}>
        <span className={`text-label-${size === 'lg' ? 'lg' : 'md'}`}>{label}</span>
        {sub !== undefined && <span className={`text-label-sm ${styles.sub}`}>{sub}</span>}
      </span>
      {trailing !== undefined && <span className={styles.trailing}>{trailing}</span>}
    </Tag>
  );
}
