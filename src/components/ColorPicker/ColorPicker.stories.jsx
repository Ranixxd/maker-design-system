import { useState } from 'react';
import ColorPicker from './ColorPicker';

export default {
  title: 'Components/ColorPicker',
  component: ColorPicker,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
색 하나를 고르는 선택기. 위에서부터 hex 입력 필드, 채도·명도 영역, 색상(hue) 슬라이더. 브라우저 기본 선택기(\`input type="color"\`)는 기기마다 모양과 기능이 달라, 모든 기기에서 같은 선택기를 준다.

**규칙**
- **불투명도는 고르지 않는다.** 값은 늘 여섯 자리 hex(\`#rrggbb\`)다
- **[적용]을 누를 때만 onChange.** 채도·명도 영역·색상 슬라이더·hex 입력 필드는 선택기 안의 색만 바꾼다. 색이 그대로면 onChange 없이 팝업만 닫는다
- **선택된 색이 아직 없는 사용처는 \`empty\`.** 사진이 든 슬롯처럼 \`value\`가 지금 색이 아니라 처음 보여 줄 색일 뿐일 때. 그 색 그대로 [적용]해도 선택한 것이라 onChange를 부른다
- **적용하면 팝업이 닫힌다.** 부모 컨테이너인 LayerPopup·Popover가 \`useOverlayClose\`로 닫기 함수를 건네고, 선택기가 적용 뒤 부른다. 사용처는 닫기 처리를 넣지 않는다
- **hex 입력 필드가 맨 위다.** 바텀시트를 드래그해 내리려던 손가락이 채도·명도 영역에 닿아 색이 바뀌지 않게 막는다
- **hex 입력 필드**: 여섯 자리를 다 입력하면 선택기의 색이 바뀐다. 엔터는 [적용]과 같다. 세 자리는 blur 때 여섯 자리로 늘려 받고, 틀린 값은 지금 색으로 돌린다. \`#\`은 입력해도 되고 안 해도 된다. 붙여 넣은 글이 색 코드면(\`#\` 유무, 세 자리 포함) 필드 값을 통째로 바꾸고 바로 선택기의 색이 된다
- **[복사]는 여섯 자리만.** hex 입력 필드 오른쪽의 복사 버튼은 필드에 보이는 여섯 자리를 \`#\` 없이 담는다. 눌렀다는 표시는 아이콘이 잠깐 체크로 바뀌는 것이고 토스트는 두지 않는다. 담은 뒤 \`onCopy\`를 한 번 부른다(사용처가 센다)
- **스포이드는 없다.**
- \`value\`에 세 자리 hex를 주면 여섯 자리로 늘려 받는다. 여덟 자리(불투명도 포함)는 받지 않는다
- LayerPopup·Popover 밖에서 쓰면 [적용]은 onChange만 부르고 닫을 것이 없다
- 다른 언어 화면에서는 \`applyLabel\`([적용])·\`hexLabel\`(hex 입력 필드 이름)·\`copyLabel\`(복사 버튼 이름)을 넘긴다. \`hexLabel\`은 텍스트면 \`label\` 뒤에 붙고, 어순이 다르면 \`(label) => 완성된 이름\` 함수를 준다

**어디에 띄우나**
- \`ColorPickerPopup\`으로 띄운다. 데스크톱은 누른 버튼 옆 Popover, 모바일은 LayerPopup 시트다. 사용처가 팝오버·시트를 따로 짜지 않는다
        `,
      },
    },
  },
  argTypes: {
    value: { control: 'color' },
    label: { control: 'text' },
    empty: { control: 'boolean' },
  },
};

export const Default = {
  name: '기본',
  render: (args) => {
    const [c, setC] = useState('#3a6fe0');
    return (
      <div style={{ width: 280 }}>
        <ColorPicker {...args} value={c} onChange={setC} />
        <p className="text-body-sm" style={{ marginTop: 12 }}>고른 값: {c}</p>
      </div>
    );
  },
};
