import styles from './WaveFooter.module.css';

export default function WaveFooter({ children, bottom, className, ...props }) {
  return (
    <footer className={[styles.foot, className].filter(Boolean).join(' ')} {...props}>
      <div className={styles.body}>
        <div className={`text-body-md ${styles.prose}`}>{children}</div>
        {bottom}
      </div>
    </footer>
  );
}
