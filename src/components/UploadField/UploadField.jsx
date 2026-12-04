import styles from './UploadField.module.css';

export default function UploadField({
  label,
  description,
  value,
  sample,
  className,
  ...props
}) {
  return (
    <button
      type="button"
      className={[styles.field, className].filter(Boolean).join(' ')}
      {...props}
    >
      <span className={[styles.box, value && styles.has].filter(Boolean).join(' ')}>
        {!value && sample && <span className={styles.sample} style={{ backgroundImage: `url("${sample}")` }} />}
        {value && <span className={styles.pick} style={{ backgroundImage: `url("${value}")` }} />}
      </span>
      {label && <span className={`text-label-md ${styles.label}`}>{label}</span>}
      {description && <span className={`text-body-sm ${styles.desc}`}>{description}</span>}
    </button>
  );
}
