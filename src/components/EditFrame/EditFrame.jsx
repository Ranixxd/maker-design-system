import { useLayoutEffect, useRef, useState } from 'react';
import LayerPopup from '../LayerPopup/LayerPopup';
import Button from '../Button/Button';
import Popover from '../Popover/Popover';
import MenuItem from '../MenuItem/MenuItem';
import Spinner from '../Spinner/Spinner';
import styles from './EditFrame.module.css';

const fits = (accept, file) => !accept || accept.split(',').some((a) => {
  const t = a.trim();
  return t.endsWith('/*') ? file.type.startsWith(t.slice(0, -1)) : file.type === t;
});

function EmptyBox({ title, description = '사진을 올려주세요', accept = 'image/*', onPick, onReject, more, alt, busy = false, photoLabel = '내 사진', busyLabel = '불러오는 중' }) {
  const input = useRef(null);
  const [over, setOver] = useState(false);
  const take = (file) => {
    if (!file) return;
    if (fits(accept, file)) onPick(file); else if (onReject) onReject(file);
  };
  const open = () => input.current && input.current.click();
  const wait = busy || !!(alt && alt.busy);
  const box = (
    <button type="button" className={styles.empty} data-over={over || undefined} disabled={wait}
      onClick={more ? undefined : open}
      onDragOver={(e) => { e.preventDefault(); setOver(true); }}
      onDragLeave={() => setOver(false)}
      onDrop={(e) => { e.preventDefault(); setOver(false); take(e.dataTransfer.files && e.dataTransfer.files[0]); }}>
      {busy ? <Spinner size="md" label={busyLabel} /> : (
        <>
          <span className="text-heading-xs">{title}</span>
          {description && <span className={`text-body-md ${styles.emptyGuide}`}>{description}</span>}
        </>
      )}
    </button>
  );
  return (
    <>
      {more && !wait ? (
        <Popover portal side="bottom" align="start" label={title} trigger={box} panelClassName={styles.emptyMenu}>
          {(close) => (
            <>
              <MenuItem label={photoLabel} onClick={() => { close(false); open(); }} />
              {more.map((m) => <MenuItem key={m.label} label={m.label} onClick={() => { close(false); m.onClick(); }} />)}
            </>
          )}
        </Popover>
      ) : box}
      {alt && (
        <button type="button" className={`${styles.empty} ${styles.emptyAlt}`} onClick={alt.onClick} disabled={wait}>
          {alt.busy ? <Spinner size="md" label={busyLabel} /> : <span className="text-heading-xs">{alt.title}</span>}
        </button>
      )}
      <input ref={input} type="file" accept={accept} hidden
        onChange={(e) => { const f = e.target.files && e.target.files[0]; e.target.value = ''; take(f); }} />
    </>
  );
}

/* footer 내용 높이를 측정해 래퍼 height로 transition한다. 첫 측정은 transition하지 않는다.
   transition 동안만 overflow: hidden으로 자른다. 캔버스 위로 뜨는 바는 .foot에 붙어 있어 잘리지 않는다 */
function FootSize({ inert, children }) {
  const wrap = useRef(null);
  const inner = useRef(null);
  /* height·data-moving은 state 대신 DOM에 직접 쓴다. state로 두면 한 프레임 늦어 커질 때 내용이 캔버스 위로 한 번 비친다 */
  useLayoutEffect(() => {
    const box = wrap.current, el = inner.current;
    if (!box || !el || typeof ResizeObserver === 'undefined') return undefined;
    let last = null, timer = 0;
    const settle = () => { clearTimeout(timer); delete box.dataset.moving; };
    const measure = () => {
      const h = el.offsetHeight;
      if (h === last) return;
      if (last !== null) {
        box.dataset.moving = '';
        clearTimeout(timer);
        /* reduced motion 등으로 transitionend가 오지 않을 때를 위한 타이머. transition 시간(300ms)보다 길게 둔다 */
        timer = setTimeout(settle, 450);
      }
      last = h;
      box.style.height = h + 'px';
    };
    const done = (e) => { if (e.target === box) settle(); };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    box.addEventListener('transitionend', done);
    return () => { ro.disconnect(); box.removeEventListener('transitionend', done); clearTimeout(timer); };
  }, []);
  return (
    <div ref={wrap} className={styles.footSize}>
      <div ref={inner} className={styles.footInner} inert={inert}>{children}</div>
    </div>
  );
}

export default function EditFrame({
  isOpen,
  onCancel,
  onDone,
  cancelLabel = '편집 취소',
  doneLabel = '편집 완료',
  doneDisabled = false,
  cancelProps,
  doneProps,
  hint,
  below,
  fabStart,
  fabEnd,
  fabOffset = 0,
  footer,
  stageRef,
  empty,
  children,
  className,
  ...props
}) {
  return (
    <LayerPopup
      isOpen={isOpen}
      onClose={onCancel}
      mobileType="page"
      desktopType="page"
      still
      className={[styles.frame, className].filter(Boolean).join(' ')}
      headerClassName={styles.head}
      bodyClassName={styles.body}
      footerClassName={styles.foot}
      headerStart={<Button variant="neutral" {...cancelProps} onClick={onCancel}>{cancelLabel}</Button>}
      headerEnd={<Button variant="accent" {...doneProps} onClick={onDone} disabled={doneDisabled || !!empty}>{doneLabel}</Button>}
      footer={footer ? (
        <>
          <FootSize inert={empty ? true : undefined}>{footer}</FootSize>
          {empty && <div className={styles.footCover} aria-hidden="true" />}
        </>
      ) : undefined}
      {...props}
    >
      <div className={[styles.stage, !((hint && !empty) || below || fabStart || fabEnd) && styles.roomy].filter(Boolean).join(' ')} ref={stageRef} style={fabOffset ? { '--edit-fab-offset': fabOffset + 'px' } : undefined}>
        <div className={styles.board}>
          {hint && !empty && <p className={`text-body-sm ${styles.hint}`}>{hint}</p>}
          {empty ? <EmptyBox {...empty} /> : children}
          {below && !empty && <div className={styles.below}>{below}</div>}
        </div>
        {fabStart && <div className={`${styles.fabSlot} ${styles.fabStart}`}>{fabStart}</div>}
        {fabEnd && <div className={`${styles.fabSlot} ${styles.fabEnd}`}>{fabEnd}</div>}
      </div>
    </LayerPopup>
  );
}
