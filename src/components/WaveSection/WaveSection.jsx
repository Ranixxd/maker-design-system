import styles from './WaveSection.module.css';

export default function WaveSection({ children, footer, className, ...props }) {
  return (
    <div className={[styles.section, className].filter(Boolean).join(' ')} {...props}>
      <div className={styles.body}>
        <article className={`text-body-md ${styles.prose}`}>{children}</article>
        {footer}
      </div>
    </div>
  );
}
