import Icon from '../Icon/Icon';
import styles from './CreateCard.module.css';

export default function CreateCard({ label, className, ...props }) {
  return (
    <button type="button" className={[styles.card, className].filter(Boolean).join(' ')} {...props}>
      <span className={styles.plus} aria-hidden="true"><Icon name="Plus" size="md" /></span>
      <span className="text-label-md">{label}</span>
    </button>
  );
}
