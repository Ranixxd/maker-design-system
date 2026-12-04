import styles from './Avatar.module.css';

export default function Avatar({ src, fallback, alt = '', size = 'sm', className }) {
  return (
    <img
      className={[styles.avatar, styles[size], className].filter(Boolean).join(' ')}
      src={src || fallback}
      alt={alt}
      onError={(e) => {
        if (!fallback || e.currentTarget.src.endsWith(fallback)) return;
        e.currentTarget.src = fallback;
      }}
    />
  );
}
