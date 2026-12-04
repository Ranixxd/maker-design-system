import styles from './EditTray.module.css';

export default function EditTray({ children, className, ...props }) {
  return (
    <div className={[styles.tray, className].filter(Boolean).join(' ')} {...props}>
      {children}
    </div>
  );
}

export function EditTrayBody({ value, panes, className, ...props }) {
  const cls = [styles.body, className].filter(Boolean).join(' ');
  return (
    <div className={cls} {...props}>
      {Object.entries(panes).map(([key, pane]) => (
        <TrayPane key={key} hidden={key !== value}>{pane}</TrayPane>
      ))}
    </div>
  );
}

function TrayPane({ hidden, children }) {
  return (
    <div className={[styles.pane, hidden && styles.paneHidden].filter(Boolean).join(' ')} inert={hidden}>
      <div className={styles.scroll}>{children}</div>
    </div>
  );
}
