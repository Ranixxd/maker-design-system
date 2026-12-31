import Avatar from '../Avatar/Avatar';
import Badge from '../Badge/Badge';
import StatLine from '../StatLine/StatLine';
import styles from './PostMeta.module.css';

export default function PostMeta({
  title,
  titleAs: TitleTag = 'h2',
  body,
  time,
  likes,
  takes,
  takesLabel,
  likesAriaLabel,
  takesAriaLabel,
  stats,
  name,
  avatar,
  avatarFallback,
  favorite,
  favoriteLabel = '최애',
  sns,
  more,
  className,
}) {
  const 묶음1 = title || body || time;
  const 지표 = stats || ((likes != null || takes != null)
    ? <StatLine likes={likes} takes={takes} takesLabel={takesLabel} likesAriaLabel={likesAriaLabel} takesAriaLabel={takesAriaLabel} /> : null);
  return (
    <div className={[styles.meta, className].filter(Boolean).join(' ')}>
      {묶음1 && (
        <div className={styles.head}>
          {title && <TitleTag className={`text-heading-xs ${styles.title}`}>{title}</TitleTag>}
          {body && <p className={`text-body-sm ${styles.body}`}>{body}</p>}
          {time && <p className={`text-body-sm ${styles.time}`}>{time}</p>}
        </div>
      )}
      <div className={styles.author}>
        <p className={`text-body-sm ${styles.by}`}>
          {avatar !== undefined && <Avatar size="sm" src={avatar} fallback={avatarFallback} className={styles.avatar} />}
          <span className={styles.name}>{name}</span>
          {favorite && <Badge>{typeof favoriteLabel === 'function' ? favoriteLabel(favorite) : <>{favoriteLabel}: {favorite}</>}</Badge>}
        </p>
        {sns && <div className={`text-body-sm ${styles.sns}`}>{sns}</div>}
      </div>
      {지표 && <div className={`text-body-sm ${styles.stats}`}>{지표}</div>}
      {more && <div className={styles.more}>{more}</div>}
    </div>
  );
}
