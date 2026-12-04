import { forwardRef } from 'react';
import styles from './Button.module.css';

/* forwardRef: 없으면 사용처가 넘긴 ref가 오류 없이 버려진다 */
const Button = forwardRef(function Button({
  variant = 'primary',
  size = 'md',
  children,
  className,
  loading = false,
  loadingText,
  image,
  imagePosition = 'end',
  href,
  onClick,
  ...props
}, ref) {
  const Tag = href ? 'a' : 'button';
  const content = (
    <>
      {image && imagePosition === 'start' && <img className={styles.image} src={image} alt="" aria-hidden="true" />}
      {children}
      {image && imagePosition !== 'start' && <img className={styles.image} src={image} alt="" aria-hidden="true" />}
    </>
  );
  return (
    <Tag
      ref={ref}
      type={href ? undefined : 'button'}
      href={href}
      className={[styles.btn, styles[variant], styles[size], className].filter(Boolean).join(' ')}
      data-loading={loading || undefined}
      aria-busy={loading || undefined}
      onClick={loading ? undefined : onClick}
      {...props}
    >
      {loadingText ? (
        /* 레이블과 로딩 글자를 한 칸에 겹쳐 두어, 너비가 둘 중 긴 쪽에 맞춰 로딩 전후로 변하지 않는다 */
        <span className={styles.stack}>
          <span className={loading ? styles.slotHidden : styles.slot}>{content}</span>
          <span className={loading ? styles.slot : styles.slotHidden}>
            <span className={styles.inlineSpinner} aria-hidden="true" />
            {loadingText}
          </span>
        </span>
      ) : (
        <>
          {loading && <span className={styles.spinner} aria-hidden="true" />}
          <span className={loading ? styles.labelHidden : styles.label}>{content}</span>
        </>
      )}
    </Tag>
  );
});

export default Button;
