import { forwardRef } from 'react';
import Icon from '../Icon/Icon';
import styles from './IconButton.module.css';

/* forwardRef: 자동 포커스 등에서 사용처가 DOM 버튼에 ref를 건다 */
const IconButton = forwardRef(function IconButton({ icon, size = 'md', variant = 'neutral', loading = false, onClick, className, ...props }, ref) {
  return (
    <button
      ref={ref}
      type="button"
      className={[styles.btn, styles[variant], styles[size], className].filter(Boolean).join(' ')}
      data-loading={loading || undefined}
      aria-busy={loading || undefined}
      onClick={loading ? undefined : onClick}
      {...props}
    >
      {/* 아이콘을 언마운트하지 않고 숨겨 로딩 중에도 버튼 크기를 유지한다 */}
      {loading && <span className={styles.spinner} aria-hidden="true" />}
      <Icon name={icon} size={size === 'sm' ? 'sm' : 'md'} className={loading ? styles.iconHidden : undefined} />
    </button>
  );
});

export default IconButton;
