import { useState } from 'react';
import ColorPickerPopup from './ColorPickerPopup';
import SelectTile from '../SelectTile/SelectTile';
import Button from '../Button/Button';

export default {
  title: 'Components/ColorPickerPopup',
  component: ColorPickerPopup,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
\`ColorPicker\`를 띄우는 팝업. \`trigger\`를 넘기면 데스크톱은 트리거 옆 \`Popover\`, 모바일(767px 이하)은 하단 \`LayerPopup\` 시트로 띄운다.

**규칙**
- ColorPicker를 띄우는 곳은 모두 이것을 쓴다. 곳마다 Popover·시트를 따로 구현하지 않는다. \`ColorPalette\`의 직접 고르기도 이것이다
- 둘 다 body로 portal되어 편집 화면 같은 모달 위에 표시된다
- [적용]하면 닫힌다. 사용처는 닫는 코드를 달지 않는다
- \`onOpen\`: 열릴 때 한 번 불린다(그 타일을 선택된 항목으로 지정하기 등)
- \`empty\`: 선택된 색이 아직 없는 상태(사진이 든 타일). \`value\`는 처음 표시할 색이고, 그대로 [적용]해도 \`onChange\`가 온다. 규칙은 \`ColorPicker\`
- \`trigger\` 없이 \`open\`·\`onOpenChange\`로만 열 수도 있다(메뉴 항목에서 여는 곳). 그때는 화면 크기와 상관없이 \`LayerPopup\`이다
- \`trigger\`는 ref를 받을 수 있어야 한다. \`open\`을 주지 않으면 내부 상태로 열고 닫는다
- \`onCopy\`: hex 필드의 [복사] 뒤 한 번 불린다. \`ColorPicker\`에 그대로 넘긴다
- \`applyLabel\`·\`hexLabel\`·\`copyLabel\`은 \`ColorPicker\`에, \`closeLabel\`(시트의 닫기 버튼 이름)은 \`LayerPopup\`에 그대로 넘긴다
        `,
      },
    },
  },
};

export const Default = {
  name: '버튼으로 열기',
  render: () => {
    const [c, setC] = useState('#3a6fe0');
    return (
      <div style={{ paddingTop: 360 }}>
        <ColorPickerPopup title="배경색" value={c} onChange={setC}
          trigger={<SelectTile size="md" label="배경색 고르기" fill={c} />} />
      </div>
    );
  },
};

export const Controlled = {
  name: '밖에서 열기',
  render: () => {
    const [c, setC] = useState('#ff8fb8');
    const [open, setOpen] = useState(false);
    return (
      <>
        <Button variant="secondary" onClick={() => setOpen(true)}>색 고르기</Button>
        <p className="text-body-sm">고른 값: {c}</p>
        <ColorPickerPopup title="말풍선 색" value={c} onChange={setC} open={open} onOpenChange={setOpen} />
      </>
    );
  },
};
