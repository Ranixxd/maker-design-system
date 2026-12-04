import Icon from '../Icon/Icon';
import styles from './StatLine.module.css';

/* 이어 만들기 아이콘. 이 값 하나로 관리한다 */
export const TAKE_ICON = 'Repeat';

export default function StatLine({
  likes = 0,
  takes,
  takesLabel,
  className,
}) {
  const 말 = takes > 0 && takesLabel ? takesLabel : '';
  return (
    <span className={[styles.line, className].filter(Boolean).join(' ')}>
      <span className={styles.item} aria-label={`좋아요 ${likes}`}>
        <Icon name="Heart" size="sm" strokeWidth={2} className={styles.icon} />
        <span>{likes}</span>
      </span>
      {takes != null && (
        <>
          <span aria-hidden="true">·</span>
          <span className={styles.item} aria-label={말 ? undefined : `이어 만든 수 ${takes}`}>
            <Icon name={TAKE_ICON} size="sm" strokeWidth={2} className={styles.icon} />
            <span>{takes}{말}</span>
          </span>
        </>
      )}
    </span>
  );
}
