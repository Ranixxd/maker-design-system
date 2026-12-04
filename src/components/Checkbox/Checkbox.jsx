import styles from './Checkbox.module.css';

export default function Checkbox({
  checked = false,
  onChange,
  disabled = false,
  align = 'center',
  children,
  className,
  ...props
}) {
  return (
    <label className={[`text-body-md`, styles.option, styles[align], disabled ? styles.disabled : '', className]
      .filter(Boolean).join(' ')}>
      <input
        type="checkbox"
        checked={checked}
        disabled={disabled}
        onChange={(e) => onChange && onChange(e.target.checked)}
        className={styles.input}
        {...props}
      />
      {children}
    </label>
  );
}
