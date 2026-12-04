import styles from './Dot.module.css';

export default function Dot({ size = 'md', ring = false, className, ...props }) {
  return (
    <span
      className={[styles.dot, styles[size], ring && styles.ring, className].filter(Boolean).join(' ')}
      aria-hidden="true"
      {...props}
    />
  );
}
