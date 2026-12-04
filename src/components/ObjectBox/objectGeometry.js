/* 개체는 { x, y, w, h, rot }이고 x·y가 중심, 단위는 캔버스 좌표 단위다.
   화면 px 값은 unit(화면 1px이 캔버스 좌표로 얼마인가)을 곱해 바꾼다 */

export const SNAP = 4;          // 가운데 스냅 거리(화면 px)
export const ANGLE_SNAP = 0.07; // 각도 스냅(라디안, 약 4도)
export const HANDLE_HIT = 20;   // 핸들 터치 영역 반지름(화면 px)
export const ROT_ARM = 30;      // 회전 핸들 선 길이(화면 px)
export const DOT_R = 6;         // 핸들 반지름(화면 px)
export const LINE = 1.5;        // 박스 선·핸들 stroke 굵기
export const MIN_SIZE = 20;     // 최소 변(화면 px)

/* 모서리 순서: 왼쪽 위, 오른쪽 위, 오른쪽 아래, 왼쪽 아래. 맞은편은 (i + 2) % 4 */
export const BOX_CORNERS = [[-1, -1], [1, -1], [1, 1], [-1, 1]];

export const canOf = (c) => ({ move: true, resize: true, rotate: true, handles: true, anchor: 'corner', ...(c || {}) });

export function snapAngle(rad) {
  const near = Math.round(rad / (Math.PI / 2)) * (Math.PI / 2);
  return Math.abs(rad - near) < ANGLE_SNAP ? near : rad;
}

/* 개체 로컬 좌표(중심 기준)를 캔버스 좌표로 변환한다(회전 반영) */
export function boxToWorld(o, lx, ly) {
  const c = Math.cos(o.rot || 0), s = Math.sin(o.rot || 0);
  return { x: o.x + lx * c - ly * s, y: o.y + lx * s + ly * c };
}

export function boxHit(list, px, py, skip) {
  for (let i = list.length - 1; i >= 0; i--) {
    const o = list[i];
    if (skip && skip(o)) continue;
    const c = Math.cos(-(o.rot || 0)), s = Math.sin(-(o.rot || 0));
    const dx = px - o.x, dy = py - o.y;
    if (Math.abs(dx * c - dy * s) <= o.w / 2 && Math.abs(dx * s + dy * c) <= o.h / 2) return i;
  }
  return -1;
}

/* 핸들 위치(캔버스 좌표). 모서리 넷, 위 변 가운데, 회전 핸들 */
export function handlePoints(o, unit) {
  const hw = o.w / 2, hh = o.h / 2;
  const corners = BOX_CORNERS.map(([sx, sy]) => boxToWorld(o, sx * hw, sy * hh));
  const top = boxToWorld(o, 0, -hh);
  const a = o.rot || 0;
  const rot = { x: top.x + Math.sin(a) * ROT_ARM * unit, y: top.y - Math.cos(a) * ROT_ARM * unit };
  return { corners, top, rot };
}
