import { cloneElement, useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import Popover from '../Popover/index.js';
import LayerPopup from '../LayerPopup/index.js';
import ColorPicker from '../ColorPicker/index.js';
import styles from './ColorPickerPopup.module.css';

/* LayerPopup과 같은 breakpoint(768px)로 Popover와 시트를 가른다 */
const MOBILE_Q = '(max-width: 767px)';
function useIsMobile() {
  const [m, setM] = useState(() => typeof window !== 'undefined' && window.matchMedia(MOBILE_Q).matches);
  useEffect(() => {
    const mq = window.matchMedia(MOBILE_Q);
    const on = (e) => setM(e.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return m;
}

export default function ColorPickerPopup({
  trigger,
  value,
  onChange,
  title,
  open: openProp,
  onOpenChange,
  onOpen,
  empty = false,
  onCopy,
  side = 'top',
  align = 'end',
  applyLabel,
  hexLabel,
  copyLabel,
  closeLabel,
}) {
  const mobile = useIsMobile();
  const [own, setOwn] = useState(false);
  const open = openProp ?? own;
  const setOpen = (o) => { if (openProp === undefined) setOwn(o); onOpenChange?.(o); };

  /* Popover는 onOpenChange 참조가 바뀔 때마다 다시 부른다. 참조를 고정해 리렌더마다 onOpen이 불리지 않게 한다 */
  const onOpenRef = useRef(onOpen);
  onOpenRef.current = onOpen;
  const onPopover = useCallback((o) => { if (o) onOpenRef.current?.(); }, []);

  const picker = (
    <ColorPicker value={value} onChange={onChange} label={title} empty={empty} onCopy={onCopy}
      applyLabel={applyLabel} hexLabel={hexLabel} copyLabel={copyLabel} />
  );

  if (trigger && !mobile) {
    return (
      <Popover portal side={side} align={align} trigger={trigger} label={title} panelClassName={styles.pop}
        onOpenChange={onPopover}>{picker}</Popover>
    );
  }
  return (
    <>
      {trigger && cloneElement(trigger, {
        'aria-haspopup': 'dialog',
        onClick: (e) => { trigger.props.onClick?.(e); onOpen?.(); setOpen(true); },
      })}
      {typeof document !== 'undefined' && createPortal(
        <LayerPopup isOpen={open} onClose={() => setOpen(false)} title={title} closeLabel={closeLabel} mobileType="sheet">{picker}</LayerPopup>,
        document.body,
      )}
    </>
  );
}
