import { forwardRef } from 'react';
import styles from './SelectTile.module.css';

/* 선택 타일(2026-10-12, 덕꾸 앱의 SelectTile을 웹으로 옮겼다). 편집 화면 아래 자리에서 여럿 중 하나를 고르는 네모 칸이다.
   색은 fill로 칸 자체를 칠하고, 그 밖에는 아이콘이나 사진·그림 미리보기를 담는다. 칸 안에 동그란 색 견본을 두지 않는다(2026-10-13 사용자).

   타일을 조합해 쓰는 두 축 중 칸 쪽이다. 담는 그릇은 SelectRow, 색 타일을 채운 줄은 ColorPalette다.

   forwardRef: Popover의 trigger로 쓴다(색 직접 고르기 타일을 누르면 선택기가 뜬다) */
const SelectTile = forwardRef(function SelectTile({
  selected = false,
  size = 'md',          // 'md'(칸 40) | 'sm'(칸 32)
  label,                // 낭독기 이름. showLabel이면 칸 아래 글자로도 선다
  showLabel = false,
  fill,                 // 색(#hex), 'rainbow'(직접 고르기), 'transparent'(체크무늬, 투명). 주면 칸 자체를 칠한다. 칸 안에 견본을 따로 두지 않는다(2026-10-13)
  className,
  children,
  ...props              // onClick 등은 단추에 붙는다
}, ref) {
  const rainbow = fill === 'rainbow';
  const clear = fill === 'transparent';
  return (
    <button
      ref={ref}
      type="button"
      className={[styles.tile, showLabel && styles.labeled, className].filter(Boolean).join(' ')}
      aria-pressed={selected}
      aria-label={showLabel ? undefined : label}
      {...props}
    >
      <span className={[styles.box, styles[size], fill && styles.filled, rainbow && styles.fillRainbow, clear && styles.fillClear, selected && styles.on].filter(Boolean).join(' ')}
        style={fill && !rainbow && !clear ? { background: fill } : undefined}>{children}</span>
      {showLabel && <span className={`text-label-xs ${styles.label}`}>{label}</span>}
    </button>
  );
});

export default SelectTile;

/* 둘레가 투명한 그림(스티커, 말풍선 모양 등)에 준다. 칸 여백 안에서 그림이 잘리지 않고 다 보인다 */
export const tileFillClass = styles.fill;

/* 사진이나 칸 끝까지 그려진 미리보기에 준다. 칸이 여백 없이 꽉 차고, 정사각이 아니면 가장자리가 잘린다 */
export const tileCoverClass = styles.cover;
