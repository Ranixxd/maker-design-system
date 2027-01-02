import styles from './Footer.module.css';

export default function Footer({ credit, onMuted = false, className, children, ...props }) {
  return (
    <footer className={[styles.root, onMuted && styles.onMuted, className].filter(Boolean).join(' ')} {...props}>
      {credit}
      {children && <div className={styles.links}>{children}</div>}
    </footer>
  );
}

export function FooterLink({ className, children, ...props }) {
  return (
    <a className={['text-label-xs', styles.link, className].filter(Boolean).join(' ')} {...props}>{children}</a>
  );
}
