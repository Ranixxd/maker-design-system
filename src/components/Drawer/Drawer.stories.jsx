import { useState } from 'react';
import Drawer from './Drawer';
import Button from '../Button/Button';
import MenuItem from '../MenuItem/MenuItem';
import IconButton from '../IconButton/IconButton';

export default {
  title: 'Components/Drawer',
  component: Drawer,
  parameters: {
    docs: {
      description: {
        component: `화면 가장자리에서 밀려나오는 패널. 메뉴처럼 목적지가 여럿일 때 목록을 펼쳐 보이는 용도다.

바깥 영역을 누르거나 Esc를 누르면 닫히고, 열려 있는 동안 뒤 화면은 스크롤되지 않는다.

열림 상태는 사용처가 들고 \`open\`·\`onClose\`로 주고받는다. 열리면 포커스가 패널 안 첫 포커스 가능한 요소로 옮겨진다.

### LayerPopup과 어떻게 다른가

LayerPopup은 **하나의 일을 끝내는** 용도, Drawer는 **어디로 갈지 고르는** 용도다.
Drawer 위에서 모달이 열릴 수는 있어도 그 반대로 쓰지 않는다.

### 안에 무엇을 넣을지는 사용처가 정한다

이 부품은 컨테이너만 맡는다. 메뉴 내용은 사용처가 넣는다.

### 닫기 버튼을 기본으로 두지 않는다

바깥 영역 누르기·Esc로 닫는다. 바깥 영역이 잘 안 보이는 배치라면 \`showClose\`로 켠다.`,
      },
    },
  },
  argTypes: {
    side: { description: '패널이 나오는 쪽. `left` | `right`' },
    label: { description: '패널(`nav`)의 `aria-label`. 스크린 리더가 읽는 이름이다' },
  },
};

function Demo({ children, ...props }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>메뉴 열기</Button>
      <Drawer {...props} open={open} onClose={() => setOpen(false)}>
        {children}
      </Drawer>
    </>
  );
}

export const Default = {
  render: () => (
    <Demo label="사이드 메뉴">
      <div style={{ padding: 'var(--spacing-4)' }}>
        <MenuItem size="lg" label="카톡테마 만들기" />
      </div>
    </Demo>
  ),
};

export const RightSide = {
  name: '오른쪽에서',
  render: () => (
    <Demo side="right" label="사이드 메뉴">
      <div style={{ padding: 'var(--spacing-4)' }}>
        <MenuItem size="lg" label="첫번째" />
        <MenuItem size="lg" label="두번째" />
      </div>
    </Demo>
  ),
};

export const WithClose = {
  name: '닫기 버튼 포함',
  render: () => (
    <Demo showClose label="사이드 메뉴">
      <div style={{ padding: 'var(--spacing-4)' }}>
        <MenuItem size="lg" label="카톡테마 만들기" />
      </div>
    </Demo>
  ),
};
