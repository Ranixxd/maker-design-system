import styles from './Switch.module.css';

export default function Switch({
  checked = false,
  onChange,
  disabled = false,
  label,
  children,
  className,
  ...props
}) {
  return (
    <label className={['text-body-md', styles.option, disabled ? styles.disabled : '', className]
      .filter(Boolean).join(' ')}>
      <input
        type="checkbox"
        role="switch"
        checked={checked}
        disabled={disabled}
        aria-label={children ? undefined : label}
        onChange={(e) => onChange && onChange(e.target.checked)}
        className={styles.input}
        {...props}
      />
      <span className={styles.track} aria-hidden="true"><span className={styles.thumb} /></span>
      {children}
    </label>
  );
}
