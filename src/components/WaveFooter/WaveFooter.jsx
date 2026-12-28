import styles from './WaveFooter.module.css';

export default function WaveFooter({ children, bottom, className, ...props }) {
  return (
    <div className={[styles.foot, className].filter(Boolean).join(' ')} {...props}>
      <div className={styles.body}>
        <article className={`text-body-md ${styles.prose}`}>{children}</article>
        {bottom && <footer>{bottom}</footer>}
      </div>
    </div>
  );
}
