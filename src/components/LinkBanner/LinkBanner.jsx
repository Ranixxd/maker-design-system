import { ChevronRight } from 'lucide-react';
import styles from './LinkBanner.module.css';

export default function LinkBanner({ href, onClick, media, wrap = false, children, className, ...props }) {
  const Tag = href ? 'a' : onClick ? 'button' : 'div';
  const moves = Tag !== 'div';
  return (
    <Tag
      className={[styles.banner, 'text-label-xs', className].filter(Boolean).join(' ')}
      href={href}
      type={Tag === 'button' ? 'button' : undefined}
      onClick={onClick}
      {...props}
    >
      {media && <span className={styles.media}>{media}</span>}
      <span className={[styles.text, wrap && styles.wrap].filter(Boolean).join(' ')}>{children}</span>
      {moves && <ChevronRight size={14} aria-hidden="true" />}
    </Tag>
  );
}

export const linkBannerClip = styles.clip;
