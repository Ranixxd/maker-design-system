import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import Badge from '../Badge/Badge';
import IconButton from '../IconButton/IconButton';
import styles from './ImageViewer.module.css';

export default function ImageViewer({
  label,
  onClose,
  lead,
  hint = '이미지를 꾹 누르거나 우클릭하여 저장해요.',
  closeLabel = '닫기',
  escBlocked = false,
  src,
  alt = '',
  imageClassName,
  caption,
  above,
  below,
  meta,
  footer,
  className,
  children,
}) {
  const closeRef = useRef(null);

  /* capture 단계에서 Esc를 받는다. bubble 단계면 위에 뜬 모달이 같은 Esc로 먼저 닫힌 뒤 이 뷰어까지 함께 닫힌다 */
  const blockedRef = useRef(escBlocked);
  blockedRef.current = escBlocked;
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape' && !blockedRef.current) onClose?.(); };
    addEventListener('keydown', onKey, true);
    return () => removeEventListener('keydown', onKey, true);
  }, [onClose]);
  useEffect(() => { closeRef.current?.focus(); }, []);

  /* 스크롤 잠금은 html에 건다. 위에 뜨는 LayerPopup은 닫힐 때 body의 잠금을 풀므로,
     body에 걸면 뷰어가 열린 채 뒤 페이지가 스크롤된다 */
  useEffect(() => {
    const root = document.documentElement;
    const before = root.style.overflow;
    root.style.overflow = 'hidden';
    return () => { root.style.overflow = before; };
  }, []);

  /* stage 크기에서 다른 요소의 높이와 margin을 뺀 영역에 원본 비율로 맞춘다 */
  const stageRef = useRef(null);
  const figureRef = useRef(null);
  const imgRef = useRef(null);
  const [size, setSize] = useState(null);
  const measure = useCallback(() => {
    const stage = stageRef.current, img = imgRef.current;
    if (!stage || !img || !img.naturalWidth) return;
    const others = [...stage.children].filter((el) => el !== figureRef.current && el.dataset.flow !== 'off');
    /* 간격이 margin이라 figure 자신의 margin도 뺀다 */
    const margins = (el) => {
      const s = getComputedStyle(el);
      return parseFloat(s.marginTop) + parseFloat(s.marginBottom);
    };
    const used = others.reduce((s, el) => s + el.getBoundingClientRect().height + margins(el), margins(figureRef.current));
    const W = stage.clientWidth, H = Math.max(0, stage.clientHeight - used);
    const k = Math.min(1, W / img.naturalWidth, H / img.naturalHeight);
    const next = { w: Math.floor(img.naturalWidth * k), h: Math.floor(img.naturalHeight * k) };
    setSize((s) => (s && s.w === next.w && s.h === next.h ? s : next));
  }, []);
  useLayoutEffect(() => {
    const stage = stageRef.current;
    if (!stage) return undefined;
    const ro = new ResizeObserver(measure);
    ro.observe(stage);
    return () => ro.disconnect();
  }, [measure]);
  useLayoutEffect(() => { measure(); }, [measure, src, hint, above, caption, below, meta]);

  /* 내부 클릭이 스크림의 onClose로 버블링되지 않게 막는다 */
  const 멈춤 = (e) => e.stopPropagation();

  return (
    <div className={[styles.dim, className].filter(Boolean).join(' ')} onClick={onClose}
      role="dialog" aria-modal="true" aria-label={label}>
      <div className={styles.topBar} onClick={멈춤}>
        {lead}
        <div className={styles.spacer} />
        <IconButton ref={closeRef} icon="X" aria-label={closeLabel} onClick={onClose} />
      </div>

      <div className={styles.body}>
        <div ref={stageRef} className={styles.stage}>
          {hint && <p className={`text-body-sm ${styles.hint}`} onClick={멈춤}>{hint}</p>}
          {above && <div className={styles.above} onClick={멈춤}>{above}</div>}
          {src ? (
            <div ref={figureRef} className={styles.figure} onClick={멈춤}>
              <img ref={imgRef} className={[styles.image, imageClassName].filter(Boolean).join(' ')} src={src} alt={alt}
                style={size ? { width: size.w, height: size.h } : { width: 0, height: 0, visibility: 'hidden' }} onLoad={measure} />
              {meta && size && <div className={styles.metaBadge}><Badge variant="overlay">{meta}</Badge></div>}
            </div>
          ) : meta && <p className={`text-body-sm ${styles.meta}`} onClick={멈춤}>{meta}</p>}
          {caption && <p className={`text-body-md ${styles.caption}`} onClick={멈춤}>{caption}</p>}
          {below && <div className={styles.below} onClick={멈춤}>{below}</div>}
          {children && <div data-flow="off" className={styles.extra} onClick={멈춤}>{children}</div>}
        </div>
      </div>

      {footer && (
        <div className={styles.footer} onClick={멈춤}>
          <div className={styles.footerInner}>{footer}</div>
        </div>
      )}
    </div>
  );
}
