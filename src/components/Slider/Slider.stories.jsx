import { useState } from 'react';
import Slider from './Slider';

export default {
  title: 'Components/Slider',
  component: Slider,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
값 하나를 드래그해서 고르는 슬라이더. 숫자를 입력하는 것보다 드래그하면서 결과가 바뀌는 것을 보는 편이 빠른 곳에 쓴다(주인장의 냉장고에서 팔·다리 간격 맞추기).

**규칙**
- **드래그하는 동안 계속 onChange.** 포인터를 뗄 때까지 기다리지 않는다. 값은 숫자로 넘긴다
- **값은 사용처가 든다.** \`value\`·\`onChange\`로 주고받는다
- **레이블이 화면에 안 보이면 \`label\`을 꼭 준다.** 스크린 리더가 슬라이더를 부를 이름이다
- 키보드(화살표·Home·End)로도 움직인다

**부모 컨테이너가 지킬 것**
- 슬라이더는 받은 너비를 다 채운다. 너비는 부모 컨테이너가 정한다
- 터치 영역 높이가 32px이다. 위아래로 다른 요소를 붙일 때 그만큼 공간을 준다
- 레이블·값을 함께 보이려면 부모 컨테이너가 슬라이더 위 한 행에 둔다(아래 "레이블과 함께")
        `,
      },
    },
  },
  argTypes: {
    value: { control: false },
    min: { control: 'number' },
    max: { control: 'number' },
    step: { control: 'number' },
    disabled: { control: 'boolean' },
  },
};

const Demo = (args) => {
  const [v, setV] = useState(40);
  return <Slider {...args} value={v} onChange={setV} />;
};

export const Default = {
  name: '기본',
  args: { min: 0, max: 100, step: 1, label: '간격' },
  render: (args) => <div style={{ maxWidth: 320 }}><Demo {...args} /></div>,
};

export const WithLabel = {
  name: '레이블과 함께',
  parameters: { controls: { disable: true } },
  render: () => {
    const [v, setV] = useState(60);
    return (
      <div style={{ maxWidth: 320 }}>
        <div className="text-label-sm" style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--color-text-secondary)' }}>
          <span>간격</span><span>{v}</span>
        </div>
        <Slider value={v} onChange={setV} label="간격" />
      </div>
    );
  },
};

export const Disabled = {
  name: '비활성(disabled)',
  parameters: { controls: { disable: true } },
  render: () => <div style={{ maxWidth: 320 }}><Slider value={30} disabled label="간격" /></div>,
};
