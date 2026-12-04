import styles from './MediaCard.module.css';

/* 수정 키·가운데 버튼 클릭은 브라우저의 기본 링크 동작(새 탭 등)에 맡긴다 */
const 그냥누름 = (e) => !e.defaultPrevented && e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey;

export default function MediaCard({
  src,
  alt = '',
  ratio = '4 / 5',
  title,
  titleClass = 'text-heading-xs',
  lines = 2,
  badge,
  strip,
  square = false,
  meta,
  href,
  onOpen,
  boxed = false,
  size = 'md',
  tint,
  imgProps,
  className,
  style,
  ...props
}) {
  const 글자 = boxed ? (size === 'sm' ? 'text-label-xs' : 'text-label-sm') : titleClass;
  const 줄 = boxed ? 1 : lines;
  const 제목클래스 = [글자, styles.title, 줄 === 1 ? styles.oneLine : styles.clamp]
    .filter(Boolean).join(' ');
  const onClick = onOpen ? (e) => { if (!그냥누름(e)) return; e.preventDefault(); onOpen(); } : undefined;

  return (
    <a
      href={href}
      onClick={onClick}
      className={[styles.card, boxed && styles.boxed, square && styles.square, className].filter(Boolean).join(' ')}
      style={boxed && tint ? { ...style, '--media-card-tint': tint } : style}
      {...props}
    >
      <figure className={styles.figure} style={{ aspectRatio: ratio }}>
        <img className={styles.image} src={src} alt={alt} loading="lazy" decoding="async" {...imgProps} />
        {badge && <span className={styles.badge}>{badge}</span>}
        {strip && <span className={styles.strip}>{strip}</span>}
      </figure>
      {(title || meta) && (
        <div className={styles.body}>
          {title && (
            <span className={제목클래스} style={줄 > 1 ? { '--media-card-lines': 줄 } : undefined}>
              {title}
            </span>
          )}
          {meta && <div className={styles.meta}>{meta}</div>}
        </div>
      )}
    </a>
  );
}
