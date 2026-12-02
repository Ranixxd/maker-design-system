import { useEffect, useState, useRef, useCallback } from 'react';
import IconButton from '../IconButton/IconButton';
import Title from '../Title/Title';
import { OverlayCloseContext } from '../overlayClose.js';
import styles from './LayerPopup.module.css';

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(
    () => typeof window !== 'undefined' && window.innerWidth < 768
  );
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const handler = (e) => setIsMobile(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);
  return isMobile;
}

function snapNearest(value, points) {
  return points.reduce((prev, curr) =>
    Math.abs(curr - value) < Math.abs(prev - value) ? curr : prev
  );
}

/* 이만큼(px)만 끌어도 끈 방향의 다음 스냅으로 넘어간다(2026-09-18).
   가장 가까운 스냅으로만 붙이면 반 넘게 끌어야 바뀌어 둔했다.
   24px에서 16px로 한 번 더 낮췄고(2026-09-19), 2026-09-20에 8px로 내렸다
   (사용자 "살짝만 건드려도 붙게"). 톡 치기는 보통 2~6px 안에서 끝나므로 아직 높이가 바뀌지 않는다 */
const SNAP_SWIPE_PX = 8;

/* 스냅 없는 시트(내용 높이)를 닫는 끌기 거리. 제 키의 25%(120px 넘지 않게)만 내려도 닫힌다(2026-09-18).
   전에는 화면 높이 4.5% 아래까지 끌어야 닫혀서 "잘 안 내려간다"는 말을 들었다.
   2026-09-19에 20%(96px 넘지 않게)로 낮췄고, 2026-09-20에 12%(56px 넘지 않게)로 내렸다 */
const CLOSE_RATIO = 0.12;
const CLOSE_MAX_PX = 56;
/* 스냅 있는 시트에서 손을 뗀 높이가 가장 낮은 스냅의 이 비율보다 낮으면 한 번에 닫는다.
   90%로 열린 시트를 끝까지 끌어내렸는데 50%에서 멈추면 두 번 끌어야 했다(2026-09-18).
   2026-09-19에 0.6에서 0.7로, 2026-09-20에 0.85로 올려 덜 끌어도 닫힌다 */
const SNAP_CLOSE_RATIO = 0.85;

/* 열려 있는 창을 연 순서대로 쌓아 둔다. Esc는 맨 위 창 하나만 받는다(2026-09-18).
   창 위에 시트가 뜨는 자리(말풍선 만들기 위 QnA)에서 Esc 한 번에 둘 다 닫히지 않게 한다 */
const openStack = [];
/* 뒤 화면 스크롤을 잠근 창 수. 마지막 창이 닫힐 때만 잠금을 푼다 */
let scrollLocks = 0;

function rubberBand(value, min, max) {
  if (value > max) return max + (value - max) * 0.12;
  if (value < min) return min + (value - min) * 0.12;
  return value;
}

export default function LayerPopup({
  isOpen,
  onClose,
  title,
  titleIcon,              // 제목 글자 옆 아이콘 단추 { icon, 'aria-label', onClick } (Title의 icon)
  titleAction,            // 제목 글자 옆 글자 단추 { label, onClick } (Title의 action)
  description,            // 제목 아래 설명 한 줄 (Title의 description). 머리 안에 들어가 본문과 함께 구르지 않는다
  headerStart,            // 머리 왼쪽 칸(뒤로 가기·취소처럼 이 창에서 나가는 것)
  headerEnd,              // 머리 오른쪽 칸. 주면 닫기 단추 자리를 이것이 대신한다(이미지 만들기의 [편집 완료])
  children,
  toolbar,                // 머리 아래 늘 보이는 자리(찾기칸·분류 탭·미리보기). 스크롤되지 않고 본문만 스크롤된다
  footer,                 // 본문 아래에 늘 보이는 자리(주요 단추). 본문만 스크롤된다
  mobileType = 'sheet',   // 'sheet' | 'page'
  /* 넓은 화면(768px 이상)의 모양. 'modal' 가운데 창 | 'page' 화면 전체.
     편집 화면(EditFrame)은 PC에서도 화면 전체를 쓴다(2026-10-24 사용자) */
  desktopType = 'modal',
  /* 등장 효과(덮개 fadeIn, 창 scaleIn·slideUp)를 끈다. 창이 아니라 페이지처럼 바로 서야 하는 편집 화면이 쓴다(2026-10-24 사용자) */
  still = false,

  // Sheet-only props
  initialSnap = 'auto',   // 'auto' | 20 | 50 | 90
  snapPoints = null,       // null = 스냅없이 자유드래그 | Array<20|50|90>
  closeable = true,        // false = 드래그로 닫히지 않음, 최소 20%

  /* 뒤를 어둡게 덮을지. false면 덮개가 투명해 뒤가 그대로 보인다(바깥을 누르면 닫히는 것은 같다).
     고르는 동안 뒤 화면이 바뀌는 것을 봐야 하는 창에 쓴다(색 선택기, 2026-09-18) */
  dim = true,

  className,
  headerClassName,        // 머리·본문·발판의 여백을 창마다 달리 줘야 할 때(이미지 만들기처럼 판이 창을 꽉 채우는 창)
  bodyClassName,
  footerClassName,
  ...props               // id·aria-* 등은 패널(dialog)에 그대로 붙는다
}) {
  const isMobile = useIsMobile();
  const panelRef = useRef(null);

  // null = auto height, number = fixed dvh percentage
  const [heightPct, setHeightPct] = useState(null);
  const [snapping, setSnapping] = useState(false); // controls height transition

  // Ref to always read latest heightPct inside touch handlers
  const heightPctRef = useRef(null);
  useEffect(() => { heightPctRef.current = heightPct; }, [heightPct]);

  const drag = useRef({ active: false, startY: 0, startH: 0 });
  const bodyRef = useRef(null);

  /* 바깥을 눌러 닫기는 누른 곳과 뗀 곳이 둘 다 덮개일 때만이다(2026-10-19).
     입력칸 글자를 끌어 고르다 창 밖에서 떼면 click이 둘의 공통 조상인 덮개에 떨어져 창이 닫혔다 */
  const downOnOverlay = useRef(false);

  const isSheet = isMobile && mobileType === 'sheet';
  const minH = closeable ? 0 : 20;

  // Reset state on open
  useEffect(() => {
    if (isOpen) {
      setHeightPct(initialSnap === 'auto' ? null : initialSnap);
      setSnapping(false);
    }
  }, [isOpen, initialSnap]);

  /* 열린 차례를 쌓는다. 맨 위(마지막) 창만 Esc를 받는다 */
  const selfRef = useRef({});
  useEffect(() => {
    if (!isOpen) return undefined;
    const me = selfRef.current;
    openStack.push(me);
    return () => {
      const i = openStack.indexOf(me);
      if (i >= 0) openStack.splice(i, 1);
    };
  }, [isOpen]);

  // ESC to close (only when closeable)
  useEffect(() => {
    if (!isOpen) return undefined;
    const handler = (e) => {
      if (e.key !== 'Escape' || !closeable) return;
      if (openStack[openStack.length - 1] !== selfRef.current) return;
      onClose();
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [isOpen, onClose, closeable]);

  /* 뒤 화면 스크롤 잠금. 창 위에 창이 떴다 닫혀도(편집 창 위 직접 쓰기 시트) 아래 창이 열려 있는 동안은 풀지 않는다 */
  useEffect(() => {
    if (!isOpen) return undefined;
    scrollLocks += 1;
    document.body.style.overflow = 'hidden';
    return () => {
      scrollLocks -= 1;
      if (!scrollLocks) document.body.style.overflow = '';
    };
  }, [isOpen]);

  const measureH = () => {
    const panel = panelRef.current;
    if (!panel) return 50;
    return (panel.getBoundingClientRect().height / window.innerHeight) * 100;
  };

  const onTouchStart = useCallback((e) => {
    const h = measureH();
    drag.current = { active: true, startY: e.touches[0].clientY, startH: h, startPx: panelRef.current ? panelRef.current.getBoundingClientRect().height : 0, lastY: undefined };
    setSnapping(false);
    setHeightPct(h); // auto → fixed so dragging has a baseline
  }, []);

  const onTouchMove = useCallback((e) => {
    if (!drag.current.active) return;
    drag.current.lastY = e.touches[0].clientY;
    const deltaPct = ((drag.current.startY - e.touches[0].clientY) / window.innerHeight) * 100;
    const raw = drag.current.startH + deltaPct;
    /* 스냅 없는 시트는 내용 높이 위로 늘리지 않는다. 위로 끌면 버티기만 한다 */
    const free = !snapPoints || snapPoints.length === 0;
    setHeightPct(rubberBand(raw, minH, free ? drag.current.startH : 90));
  }, [minH, snapPoints]);

  const onTouchEnd = useCallback(() => {
    if (!drag.current.active) return;
    drag.current.active = false;
    setSnapping(true);

    const h = heightPctRef.current ?? measureH();

    /* 스냅이 있으면 끈 방향으로 판단한다(2026-09-18). 톡 치기로는 높이가 바뀌지 않는다.
       - SNAP_SWIPE_PX보다 덜 움직였으면 원래 스냅으로 돌아간다
       - 위로 끌었으면 시작 스냅보다 높은 스냅 중 손을 뗀 높이에 가장 가까운 것
       - 아래로 끌었으면 시작 스냅보다 낮은 스냅 중 가장 가까운 것. 더 낮은 스냅이 없으면 닫는다 */
    if (snapPoints && snapPoints.length > 0) {
      const sorted = [...snapPoints].filter((v) => v >= minH).sort((a, b) => a - b);
      const startSnap = snapNearest(drag.current.startH, sorted);
      const upPx = drag.current.lastY === undefined ? 0 : drag.current.startY - drag.current.lastY;
      if (Math.abs(upPx) < SNAP_SWIPE_PX) { setHeightPct(startSnap); return; }
      if (upPx > 0) {
        const higher = sorted.filter((v) => v > startSnap);
        setHeightPct(higher.length ? snapNearest(h, higher) : startSnap);
        return;
      }
      const lower = sorted.filter((v) => v < startSnap);
      if (closeable && h < sorted[0] * SNAP_CLOSE_RATIO) { onClose(); return; }
      if (lower.length) { setHeightPct(snapNearest(h, lower)); return; }
      if (closeable) { onClose(); return; }
      setHeightPct(startSnap);
      return;
    }

    /* 스냅 없는 시트(내용 높이). 제 키의 12%(최대 56px)만 내려도 닫고, 아니면 원래 높이로 돌아간다.
       돌아간 뒤에는 다시 내용 높이(auto)로 둔다. 내용이 바뀌면 따라 커지고 작아져야 한다 */
    const downPx = drag.current.lastY === undefined ? 0 : drag.current.lastY - drag.current.startY;
    if (closeable && downPx > Math.min(CLOSE_MAX_PX, drag.current.startPx * CLOSE_RATIO)) {
      onClose();
      return;
    }
    if (!closeable && h < 20) {
      setHeightPct(20);
      return;
    }
    setHeightPct(drag.current.startH);
    const back = initialSnap === 'auto' ? null : initialSnap;
    setTimeout(() => { if (!drag.current.active) { setSnapping(false); setHeightPct(back); } }, 320);
  }, [snapPoints, closeable, minH, onClose, initialSnap]);

  /* 본문이 맨 위일 때 아래로 끌면 머리를 끈 것과 같이 시트가 내려간다(2026-10-17).
     첫 움직임에서 정한다. 맨 위에서 아래로 가면 우리가 갖고, 위나 옆으로 가면 본문이 구른다.
     브라우저가 한번 굴리기 시작하면 그 뒤 touchmove는 막을 수 없어서다. 막으려면 passive가 아니어야 해
     리액트 onTouchMove가 아니라 직접 붙인다. 끄는 함수는 렌더마다 새로 생기니 ref로 최신 것을 부른다 */
  const dragFns = useRef(null);
  dragFns.current = { onTouchStart, onTouchMove, onTouchEnd };
  useEffect(() => {
    const body = bodyRef.current;
    if (!isOpen || !isSheet || !body) return undefined;
    let y0 = null, x0 = 0, on = false;
    const ts = (e) => {
      on = false;
      y0 = null;
      if (e.touches.length !== 1 || body.scrollTop > 0) return;
      if (e.target.closest && e.target.closest('input, textarea, select, [contenteditable="true"], [role="slider"]')) return;
      y0 = e.touches[0].clientY;
      x0 = e.touches[0].clientX;
    };
    const tm = (e) => {
      if (y0 === null) return;
      if (!on) {
        const dy = e.touches[0].clientY - y0, dx = Math.abs(e.touches[0].clientX - x0);
        if (dy <= 0 || dx > dy || body.scrollTop > 0) { y0 = null; return; }
        on = true;
        dragFns.current.onTouchStart({ touches: [{ clientY: y0 }] });
      }
      if (e.cancelable) e.preventDefault();
      dragFns.current.onTouchMove(e);
    };
    const te = () => {
      if (on) dragFns.current.onTouchEnd();
      y0 = null;
      on = false;
    };
    body.addEventListener('touchstart', ts, { passive: true });
    body.addEventListener('touchmove', tm, { passive: false });
    body.addEventListener('touchend', te);
    body.addEventListener('touchcancel', te);
    return () => {
      body.removeEventListener('touchstart', ts);
      body.removeEventListener('touchmove', tm);
      body.removeEventListener('touchend', te);
      body.removeEventListener('touchcancel', te);
    };
  }, [isOpen, isSheet]);

  if (!isOpen) return null;

  const panelClass = isSheet
    ? styles.sheet
    : (isMobile ? mobileType === 'page' : desktopType === 'page') ? styles.page : styles.modal;

  // Inline style: only set height when we have a fixed value (not auto)
  const sheetStyle = isSheet
    ? {
        ...(heightPct !== null && { height: `${Math.max(0, heightPct)}dvh` }),
        transition: snapping ? 'height var(--motion-duration-medium-2) var(--motion-easing-standard)' : 'none',
      }
    : {};

  return (
    <div
      className={[styles.overlay, dim ? null : styles.clear, still && styles.still].filter(Boolean).join(' ')}
      onPointerDown={(e) => { downOnOverlay.current = e.target === e.currentTarget; }}
      onClick={(e) => {
        const fromOverlay = downOnOverlay.current && e.target === e.currentTarget;
        downOnOverlay.current = false;
        if (closeable && fromOverlay) onClose();
      }}
    >
      <div
        ref={panelRef}
        className={[styles.panel, panelClass, still && styles.still, className].filter(Boolean).join(' ')}
        style={sheetStyle}
        role="dialog"
        aria-modal="true"
        aria-label={typeof title === 'string' ? title : undefined}
        {...props}
        onClick={(e) => e.stopPropagation()}
      >
        {isSheet ? (
          // 드래그 가능한 헤더 영역 (그립 바 + 타이틀/닫기 버튼 포함)
          <div
            className={styles.sheetHandle}
            onTouchStart={onTouchStart}
            onTouchMove={onTouchMove}
            onTouchEnd={onTouchEnd}
          >
            <div className={styles.handleBar} />
            {(title || closeable || headerStart || headerEnd) && (
              <div className={[styles.header, headerClassName].filter(Boolean).join(' ')}>
                {headerStart && <div className={styles.headerStart}>{headerStart}</div>}
                {title && <Title size="sm" align="center" icon={titleIcon} action={titleAction} description={description} className={styles.title}>{title}</Title>}
                {headerEnd
                  ? <div className={styles.headerEnd}>{headerEnd}</div>
                  : closeable && <IconButton icon="X" size="md" className={styles.closeBtn} onClick={onClose} aria-label="닫기" />}
              </div>
            )}
          </div>
        ) : (
          <div className={[styles.header, headerClassName].filter(Boolean).join(' ')}>
            {headerStart && <div className={styles.headerStart}>{headerStart}</div>}
            {title && <Title size="sm" align="center" icon={titleIcon} action={titleAction} description={description} className={styles.title}>{title}</Title>}
            {headerEnd
              ? <div className={styles.headerEnd}>{headerEnd}</div>
              : closeable && <IconButton icon="X" size="md" className={styles.closeBtn} onClick={onClose} aria-label="닫기" />}
          </div>
        )}

        {toolbar && <div className={styles.toolbar}>{toolbar}</div>}
        <div ref={bodyRef} className={[styles.body, bodyClassName].filter(Boolean).join(' ')}>
          <OverlayCloseContext.Provider value={onClose}>{children}</OverlayCloseContext.Provider>
        </div>
        {footer && <div className={[styles.footer, footerClassName].filter(Boolean).join(' ')}>{footer}</div>}
      </div>
    </div>
  );
}
