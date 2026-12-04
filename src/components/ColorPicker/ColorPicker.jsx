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
  className,
  empty = false,
  onCopy,
}) {
  const hex = toHex6(value) || '#000000';
  /* 선택기 안의 임시 색. value가 바뀌면 따라간다 */
  const [pick, setPick] = useState(hex);
  useEffect(() => { setPick(hex); }, [hex]);
  /* hex input의 입력 중 텍스트. 덜 입력한 값으로 색을 바꾸지 않게 따로 둔다 */
  const [draft, setDraft] = useState(hex.slice(1).toUpperCase());
  const [editing, setEditing] = useState(false);
  useEffect(() => { if (!editing) setDraft(pick.slice(1).toUpperCase()); }, [pick, editing]);

  const onDraft = (e) => {
    const t = e.target.value.replace(/[^0-9a-fA-F]/g, '').slice(0, 6).toUpperCase();
    setDraft(t);
    if (t.length === 6) setPick('#' + t.toLowerCase());
  };
  const settle = () => {
    const v = toHex6(draft) || pick;
    setEditing(false);
    setPick(v);
    setDraft(v.slice(1).toUpperCase());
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
            onFocus={(e) => { setEditing(true); e.target.select(); }}
            onBlur={settle}
            onKeyDown={(e) => { if (e.key === 'Enter') { apply(settle()); e.currentTarget.blur(); } }}
            aria-label={`${label} hex 코드`}
            inputMode="text"
            autoCapitalize="characters"
            autoComplete="off"
            spellCheck={false}
            maxLength={6}
          />
          <IconButton icon={copied ? 'Check' : 'Copy'} size="sm" variant="neutral-weak" aria-label="hex 코드 복사" onClick={copy} />
        </label>
        <Button variant="secondary" size="md" onClick={() => apply(pick)}>적용</Button>
      </div>
      <HexColorPicker className={styles.picker} color={pick} onChange={(c) => setPick(c.toLowerCase())} aria-label={label} />
    </div>
  );
}
