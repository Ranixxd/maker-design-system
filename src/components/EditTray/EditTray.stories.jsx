import { useState } from 'react';
import ChipGroup from '../ChipGroup/ChipGroup';
import ColorPalette from '../ColorPalette/ColorPalette';
import EditTray, { EditTrayBody } from './EditTray';
import Slider from '../Slider/Slider';

const TABS = [{ value: 'color', label: '색상' }, { value: 'shape', label: '형태' }];
const COLORS = [{ value: '#ffffff', label: '하양' }, { value: '#1f1f1f', label: '검정' }, { value: '#dcefff', label: '하늘' }];

export default {
  title: 'Components/EditTray',
  component: EditTray,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
편집 화면 하단 고정 영역의 콘텐츠 컨테이너. \`EditFrame\`의 \`footer\`에 넣고 칩 행과 본문을 차례로 담는다.

**규칙**
- 칩 행과 본문 사이 간격은 부품이 정한다. 편집기마다 간격을 따로 정하지 않는다.
- \`EditFrame\`의 좌우 여백을 상쇄한다. 칩 그룹·선택 행은 자체 좌우 여백을 가져 화면 끝까지 닿는다. 가로 스크롤하지 않는 행은 사용처가 좌우 16을 준다.
- 칩 행 없이 슬라이더 하나만 두는 하단 고정 영역에는 쓰지 않는다.

**본문 높이(\`EditTrayBody\`)**
- 칩 행 아래 본문은 \`EditTrayBody\`에 \`value\`(선택된 칩)와 \`panes\`(\`{ 칩 값: pane }\`)로 넘긴다.
- **높이는 항상 가장 긴 pane에 맞춘다.** 칩을 바꿔도 하단 고정 영역과 캔버스가 움직이지 않는다. pane이 짧은 칩에서는 아래에 빈 공간이 남는다.
- 선택되지 않은 pane은 보이지도 눌리지도 않고 공간만 차지한다. 항상 렌더링되어 있어 내부 상태가 유지된다.
- 높이에는 상한이 있다. pane이 그보다 길면 그 pane 안에서 세로 스크롤한다. 캔버스(미리보기)가 너무 작아지지 않게 막는 것이다.
- 드래그해서 높이를 바꾸는 바텀시트(\`LayerPopup\` sheet)와 달리, 높이는 이 부품이 정한다.
        `,
      },
    },
  },
};

export const Default = {
  render: () => {
    const [tab, setTab] = useState('color');
    const [color, setColor] = useState('#ffffff');
    return (
      <div style={{ padding: '0 var(--spacing-5)' }}>
        <EditTray>
          <ChipGroup items={TABS} value={tab} onChange={setTab} label="꾸밀 곳" />
          <ColorPalette label="배경" colors={COLORS} value={color} onChange={setColor} />
        </EditTray>
      </div>
    );
  },
};

const HEIGHT_TABS = [{ value: 'color', label: '색상' }, { value: 'size', label: '크기' }, { value: 'many', label: '여럿' }];
const SLIDERS = ['가로', '세로', '기울기', '흐림', '밝기', '간격', '두께'];
function Sliders({ names }) {
  const [v, setV] = useState({});
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-3)', padding: '0 var(--spacing-4)' }}>
      {names.map((n) => <Slider key={n} label={n} value={v[n] ?? 50} min={0} max={100} onChange={(x) => setV((o) => ({ ...o, [n]: x }))} />)}
    </div>
  );
}

export const Body = {
  name: '본문 높이 (가장 긴 pane, 상한 216)',
  render: () => {
    const [tab, setTab] = useState('color');
    const [color, setColor] = useState('#ffffff');
    return (
      <div style={{ padding: '0 var(--spacing-5)', border: '1px dashed var(--color-border-default)' }}>
        <EditTray>
          <ChipGroup items={HEIGHT_TABS} value={tab} onChange={setTab} label="꾸밀 곳" />
          <EditTrayBody value={tab} panes={{
            color: <ColorPalette label="배경" colors={COLORS} value={color} onChange={setColor} />,
            size: <Sliders names={SLIDERS.slice(0, 3)} />,
            many: <Sliders names={SLIDERS} />,
          }} />
        </EditTray>
      </div>
    );
  },
};
