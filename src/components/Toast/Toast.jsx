import { createContext, useContext, useState, useCallback, useRef, useLayoutEffect } from 'react';
import styles from './Toast.module.css';

const ToastCtx = createContext(null);

/* exit 트랜지션(--motion-duration-short)이 끝난 뒤 언마운트하도록 그보다 길게 둔다 */
const EXIT_MS = 240;
const VISIBLE = 3;

function readOptions(options) {
  if (typeof options === 'number') return { duration: options, arrow: false };
  const { duration = 2100, arrow = false } = options || {};
  return { duration, arrow };
}

export function ToastProvider({ children }) {
  const [items, setItems] = useState([]);
  const [front, setFront] = useState(null);
  const uid = useRef(0);
  const nodes = useRef(new Map());

  const show = useCallback((message, options) => {
    const { duration, arrow } = readOptions(options);
    const id = ++uid.current;
    setItems(prev => [...prev, { id, message, arrow, state: 'enter' }]);
    setTimeout(() => {
      setItems(prev => {
        const live = prev.filter(t => t.state !== 'leave');
        const pos = live.findIndex(t => t.id === id);
        return prev.map(t => (t.id === id ? { ...t, state: 'leave', i: live.length - 1 - pos } : t));
      });
      setTimeout(() => setItems(prev => prev.filter(t => t.id !== id)), EXIT_MS);
    }, duration);
  }, []);

  /* enter 상태를 강제 리플로우로 한 번 그린 뒤 idle로 바꿔야 트랜지션이 돈다.
     requestAnimationFrame은 백그라운드 탭에서 멈춰 토스트가 보이지 않고 지나가므로 쓰지 않는다 */
  useLayoutEffect(() => {
    const entering = items.filter(t => t.state === 'enter');
    if (!entering.length) return;
    entering.forEach(t => nodes.current.get(t.id)?.offsetHeight);
    setItems(prev => prev.map(t => (t.state === 'enter' ? { ...t, state: 'idle' } : t)));
  }, [items]);

  /* 뒤 토스트를 맨 앞 토스트 크기에 맞춰 메시지 길이가 달라도 겹친 모서리가 맞게 한다 */
  const live = items.filter(t => t.state !== 'leave');
  const frontId = live.length ? live[live.length - 1].id : null;
  useLayoutEffect(() => {
    const el = frontId != null && nodes.current.get(frontId);
    if (!el) return;
    const size = { w: el.offsetWidth, h: el.offsetHeight };
    setFront(prev => (prev && prev.w === size.w && prev.h === size.h ? prev : size));
  }, [frontId, items.length]);

  return (
    <ToastCtx.Provider value={show}>
      {children}
      <div className={styles.container} role="status" aria-live="polite">
        <div className={styles.stack}>
          {items.map(t => {
            const i = t.state === 'leave' ? t.i : live.length - 1 - live.indexOf(t);
            const behind = i > 0 && front;
            return (
              <div
                key={t.id}
                ref={el => (el ? nodes.current.set(t.id, el) : nodes.current.delete(t.id))}
                className={`text-body-md ${styles.toast}`}
                data-state={t.state}
                data-behind={i > 0 || undefined}
                data-hidden={i >= VISIBLE || undefined}
                aria-hidden={i > 0 || undefined}
                style={{
                  '--i': i,
                  ...(behind ? { width: front.w, height: front.h } : null),
                }}
              >
                <div className={styles.content}>
                  {t.message}
                  {t.arrow && <span className={styles.arrow} aria-hidden="true" />}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </ToastCtx.Provider>
  );
}

export function useToast() {
  return useContext(ToastCtx);
}
