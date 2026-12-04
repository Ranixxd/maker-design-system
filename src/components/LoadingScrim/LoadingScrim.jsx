import Spinner from '../Spinner/Spinner';
import styles from './LoadingScrim.module.css';

export default function LoadingScrim({ isOpen = true, fullscreen = false, label = '불러오는 중…', className, ...props }) {
  if (!isOpen) return null;
  return (
    <div className={[styles.scrim, fullscreen && styles.fullscreen, className].filter(Boolean).join(' ')} role="status" aria-label={label} {...props}>
      <span className={styles.disc}>
        <Spinner size="md" />
      </span>
    </div>
  );
}
