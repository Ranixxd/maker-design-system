import styles from './Slider.module.css';

/* 네이티브 input type="range"에 스타일만 입힌다. 키보드·스크린 리더 지원은 브라우저 기본 동작이다.
   채운 쪽(progress)은 Firefox만 가상 요소가 있어, 트랙 배경 gradient에 --p(0~100%)를 넘겨 칠한다 */
export default function Slider({
  value,
  onChange,
  min = 0,
  max = 100,
  step = 1,
  label,
  disabled = false,
  className,
  style,
  ...props
}) {
  const span = max - min;
  const p = span > 0 ? Math.min(100, Math.max(0, ((value - min) / span) * 100)) : 0;
  return (
    <input
      type="range"
      className={[styles.slider, className].filter(Boolean).join(' ')}
      style={{ ...style, '--p': p + '%' }}
      value={value}
      min={min}
      max={max}
      step={step}
      disabled={disabled}
      aria-label={label}
      onChange={(e) => onChange && onChange(Number(e.target.value))}
      {...props}
    />
  );
}
