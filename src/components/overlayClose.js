import { createContext, useContext } from 'react';

/* LayerPopup·Popover의 닫기 함수를 하위 컴포넌트에 전달하는 context. 오버레이 밖에서는 null이다 */
export const OverlayCloseContext = createContext(null);

export function useOverlayClose() {
  return useContext(OverlayCloseContext);
}
