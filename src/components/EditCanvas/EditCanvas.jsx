import { forwardRef } from 'react';
import styles from './EditCanvas.module.css';

/* 사용 규칙은 EditFrame 문서의 "캔버스는 EditCanvas로 감싼다" 절에 있다 */
const EditCanvas = forwardRef(function EditCanvas({ ratio, clip = true, transparent = false, className, style, children, ...props }, ref) {
  const sized = ratio
    ? {
        width: `min(var(--edit-canvas-max-w, 340px), calc(var(--edit-canvas-max-h, 340px) * ${ratio}))`,
        aspectRatio: String(ratio),
      }
    : null;
  return (
    <div
      ref={ref}
      className={[styles.canvas, clip && styles.clip, transparent && styles.checker, className].filter(Boolean).join(' ')}
      style={{ ...sized, ...style }}
      {...props}
    >
      {children}
    </div>
  );
});

export default EditCanvas;

/* 투명을 뜻하는 체크무늬. 판 밖에서 같은 무늬를 깔 때 쓴다 */
export const checkerClass = styles.checker;
