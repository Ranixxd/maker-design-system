import styles from './ButtonNote.module.css';

export default function ButtonNote({ children, note, className }) {
  return (
    <div className={[styles.wrap, className].filter(Boolean).join(' ')}>
      {children}
      <p className={`text-body-sm ${styles.note}`}>{note}</p>
    </div>
  );
}
