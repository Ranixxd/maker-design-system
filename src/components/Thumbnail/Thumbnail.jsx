import styles from './Thumbnail.module.css';

export default function Thumbnail({ src, alt = '', size = 'sm', onClick, uploadLabel = '이미지 불러오기', className }) {
  const filled = Boolean(src);
  const interactive = Boolean(onClick);

  function handleKeyDown(e) {
    if (!interactive) return;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onClick(e);
    }
  }

  return (
    <div
      className={[
        styles.thumb,
        styles[size],
        filled && styles.filled,
        interactive && styles.clickable,
        className,
      ].filter(Boolean).join(' ')}
      onClick={onClick}
      onKeyDown={handleKeyDown}
      role={interactive ? 'button' : undefined}
      tabIndex={interactive ? 0 : undefined}
      aria-label={interactive ? alt || uploadLabel : undefined}
    >
      {src && <img src={src} alt={alt} />}
    </div>
  );
}
