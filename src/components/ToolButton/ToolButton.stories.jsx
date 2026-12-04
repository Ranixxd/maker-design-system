import { useState } from 'react';
import ToolButton from './ToolButton';

export default {
  title: 'Components/ToolButton',
  component: ToolButton,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
아이콘 아래 레이블이 붙는 세로 버튼. **툴바에 여럿이 나란히 배치될 때** 쓴다(이미지 만들기 툴바).

**Button과 가르기**
- 텍스트 레이블로 무엇을 하는지 말하는 한 줄짜리 → **Button**
- 아이콘이 먼저 눈에 들어오는 도구, 여럿이 한 행으로 배치된다 → **ToolButton**

**켜고 끄는 도구**(크기 가이드처럼)는 \`active\`를 준다. \`aria-pressed\`로 스크린 리더에도 활성 상태가 전해진다. 항상 표시되는 툴팁은 달지 않는다.

레이블이 길면 \`wide\`로 너비를 넓힌다. 줄바꿈하지 않는다.
        `,
      },
    },
  },
  argTypes: {
    label: { control: 'text' },
    active: { control: 'boolean' },
    wide: { control: 'boolean' },
    icon: { control: 'text', description: 'Icon에 등록된 아이콘 이름' },
    iconNode: { control: false, description: 'Icon에 없는 그림을 직접 넣을 때. 주면 `icon`보다 우선한다' },
  },
};

export const Default = { name: '기본', args: { icon: 'Image', label: '내 사진' } };

export const Toolbar = {
  name: '툴바',
  parameters: { controls: { disable: true } },
  render: () => {
    const [on, setOn] = useState(true);
    return (
      <div style={{ display: 'flex', gap: 'var(--spacing-2)', alignItems: 'center' }}>
        <ToolButton icon="Image" label="내 사진" />
        <ToolButton icon="Layers" label="말풍선" />
        <ToolButton icon="Plus" label="이모지" />
        <ToolButton icon="Settings" label="크기 가이드" active={on} onClick={() => setOn((v) => !v)} />
      </div>
    );
  },
};

export const Wide = { name: '레이블이 길 때', args: { icon: 'Check', label: '기본과 위치 맞추기', wide: true } };
