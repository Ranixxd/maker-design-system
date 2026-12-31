import { useEffect, useRef, useState } from 'react';
import { HexColorPicker } from 'react-colorful';
import Button from '../Button/index.js';
import IconButton from '../IconButton/index.js';
import { useOverlayClose } from '../overlayClose.js';
import styles from './ColorPicker.module.css';

function toHex6(v) {
  const s = String(v || '').trim().replace(/^#/, '').toLowerCase();
  if (/^[0-9a-f]{6}$/.test(s)) return '#' + s;
  if (/^[0-9a-f]{3}$/.test(s)) return '#' + s.split('').map((c) => c + c).join('');
  return null;
}

export default function ColorPicker({
  value,
  onChange,
  label = '색상',
  applyLabel = '적용',
  hexLabel = 'hex 코드',
  copyLabel = 'hex 코드 복사',
  className,
  empty = false,
  onCopy,
}) {
  const hex = toHex6(value) || '#000000';
  /* pick은 선택기 안의 임시 색, draft는 hex input 글자. 덜 입력한 값으로 색을 바꾸지 않게 둘을 나눈다.
     draft는 입력할 때만 pick과 달라지고, 다른 경로(value, 채도·명도 영역, 색상 슬라이더, 붙여넣기, blur)는 show로 둘을 함께 바꾼다.
     input 포커스나 blur로 동기화를 가르면 포커스를 옮기지 않는 환경에서 draft가 멈춘다 */
  const [pick, setPick] = useState(hex);
  const [draft, setDraft] = useState(hex.slice(1).toUpperCase());
  const show = (c) => { setPick(c); setDraft(c.slice(1).toUpperCase()); };
  useEffect(() => { show(hex); }, [hex]);

  const onDraft = (e) => {
    const t = e.target.value.replace(/[^0-9a-fA-F]/g, '').slice(0, 6).toUpperCase();
    setDraft(t);
    if (t.length === 6) setPick('#' + t.toLowerCase());
  };
  /* maxLength가 붙여넣은 글자를 먼저 잘라 '#'이 붙은 일곱 자는 다섯 자리만 남는다. 색 코드로 읽히면 기본 붙여넣기 대신 통째로 받는다 */
  const onPaste = (e) => {
    const v = toHex6(e.clipboardData?.getData('text'));
    if (!v) return;
    e.preventDefault();
    show(v);
  };
  const settle = () => {
    const v = toHex6(draft) || pick;
    show(v);
    return v;
  };
  /* Clipboard API가 막힌 환경(비보안 컨텍스트·웹뷰)은 input을 선택해 execCommand('copy')로 대신한다. 그것도 실패하면 체크 표시를 하지 않는다 */
  const [copied, setCopied] = useState(false);
  const copiedT = useRef(null);
  const inputRef = useRef(null);
  useEffect(() => () => clearTimeout(copiedT.current), []);
  const copy = async () => {
    let ok = true;
    try { await navigator.clipboard.writeText(draft); }
    catch { inputRef.current?.select(); ok = document.execCommand('copy'); }
    if (!ok) return;
    setCopied(true);
    onCopy?.();
    clearTimeout(copiedT.current);
    copiedT.current = setTimeout(() => setCopied(false), 1500);
  };
  const closeOverlay = useOverlayClose();
  const apply = (v) => {
    if (empty || v !== hex) onChange?.(v);
    closeOverlay?.();
  };

  return (
    <div className={[styles.root, className].filter(Boolean).join(' ')}>
      <div className={styles.row}>
        <label className={styles.hex}>
          <span className={`text-body-md ${styles.hash}`} aria-hidden="true">#</span>
          <input
            ref={inputRef}
            className={`text-body-md ${styles.hexInput}`}
            value={draft}
            onChange={onDraft}
            onPaste={onPaste}
            onFocus={(e) => e.target.select()}
            onBlur={settle}
            onKeyDown={(e) => { if (e.key === 'Enter') { apply(settle()); e.currentTarget.blur(); } }}
            aria-label={typeof hexLabel === 'function' ? hexLabel(label) : `${label} ${hexLabel}`}
            inputMode="text"
            autoCapitalize="characters"
            autoComplete="off"
            spellCheck={false}
            maxLength={6}
          />
          <IconButton icon={copied ? 'Check' : 'Copy'} size="sm" variant="neutral-weak" aria-label={copyLabel} onClick={copy} />
        </label>
        <Button variant="secondary" size="md" onClick={() => apply(pick)}>{applyLabel}</Button>
      </div>
      <HexColorPicker className={styles.picker} color={pick} onChange={(c) => show(c.toLowerCase())} aria-label={label} />
    </div>
  );
}
