import { useState } from 'react';
import Chip from './Chip';

export default {
  title: 'Components/Chip',
  component: Chip,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
알약 모양의 작은 선택 컨트롤. 여럿 중 하나로 필터링하는 곳에 쓴다(이모지 분류, 말풍선 색, 좋아하는 색, 편집 패널 구역).

**Chip과 SegmentedControl 가르기**
- 먼저 볼 것은 항목 수가 아니라 무엇을 바꾸나다. 같은 종류의 콘텐츠를 분류로 필터링하면 항목이 둘이어도 Chip(업데이트 소식의 기능·약관), 같은 영역에서 다른 화면·모드로 전환하면 SegmentedControl(만들기|자랑)
- 항목이 늘어날 수 있고 넘치면 가로 스크롤하면 Chip, 2~3개가 한 행을 꽉 채워 나눠 가지면 SegmentedControl

**쓰지 않는 곳**: 눌러서 이동만 하는 것. 그건 링크나 Button이다. Chip은 선택 상태(\`selected\`)가 유지된다.

**지우기 붙은 칩**(\`onRemove\`): 칩 안 오른쪽에 ×가 표시된다. 추가·삭제하는 칩 행(배경 만들기 레이어)에 쓴다. \`removeLabel\`에 무엇을 지우는지 적는다.
칩에는 CornerButton을 쓰지 않는다. 옆 칩과 붙어 잘못 누르기 쉽다.

**색 점 칩**(\`swatch\`): 색으로 거르는 칩은 이모지 대신 레이블 앞에 색 점을 둔다. 점의 색은 이미지 콘텐츠의 색이라 사용처가 값을 준다(토큰이 아니다). \`leading\`과 함께 주지 않는다.

**여럿을 나열하고 하나를 선택하는 행은 \`ChipGroup\`을 쓴다.** 그 밖에 직접 나열할 때는 부모 컨테이너가 \`display:flex; gap: var(--spacing-1)\`로 행을 만들고,
넘치면 \`overflow-x:auto\`로 스크롤한다. Chip 자신은 줄바꿈하지 않는다.
        `,
      },
    },
  },
  argTypes: {
    selected: { control: 'boolean' },
    children: { control: 'text' },
    leading: { description: '레이블 앞에 두는 이모지 등 작은 요소.' },
    onRemove: { description: '주면 칩 안 오른쪽에 ×가 표시된다. 칩을 지우는 동작에만 쓴다.' },
  },
};

export const Default = { name: '기본', args: { children: '표정' } };
export const Selected = { name: '선택됨(selected)', args: { children: '표정', selected: true } };

export const Row = {
  name: '한 행에 여럿',
  parameters: { controls: { disable: true } },
  render: () => {
    const [cur, setCur] = useState('all');
    const items = [['all', '전체'], ['white', '하양'], ['black', '검정'], ['pink', '분홍'], ['blue', '파랑']];
    return (
      <div style={{ display: 'flex', gap: 'var(--spacing-1)', overflowX: 'auto' }}>
        {items.map(([id, label]) => (
          <Chip key={id} selected={cur === id} onClick={() => setCur(id)}>{label}</Chip>
        ))}
      </div>
    );
  },
};

export const WithLeading = {
  name: '앞에 이모지(leading)',
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: 'flex', gap: 'var(--spacing-1)' }}>
      <Chip leading="🩷" selected>분홍</Chip>
      <Chip leading="💛">노랑</Chip>
    </div>
  ),
};

export const WithSwatch = {
  name: '색 점(swatch)',
  parameters: { controls: { disable: true } },
  render: () => {
    const [on, setOn] = useState(new Set(['분홍색']));
    const items = [['흰색', '#FFFFFF'], ['베이지색', '#EAD9BC'], ['분홍색', '#F5A3C0'], ['남색', '#1F2D6B']];
    const flip = (n) => { const s = new Set(on); s.has(n) ? s.delete(n) : s.add(n); setOn(s); };
    return (
      <div style={{ display: 'flex', gap: 'var(--spacing-1)' }}>
        {items.map(([n, c]) => <Chip key={n} swatch={c} selected={on.has(n)} onClick={() => flip(n)}>{n}</Chip>)}
      </div>
    );
  },
};

export const Removable = {
  name: '지우기 붙은 칩',
  parameters: { controls: { disable: true } },
  render: () => {
    const [n, setN] = useState(3);
    const [cur, setCur] = useState(1);
    return (
      <div style={{ display: 'flex', gap: 'var(--spacing-1)' }}>
        {Array.from({ length: n }, (_, i) => (
          <Chip key={i} selected={cur === i} onClick={() => setCur(i)}
            onRemove={i > 0 && cur === i ? () => { setN(n - 1); setCur(i - 1); } : undefined}
            removeLabel={'레이어 ' + (i + 1) + ' 지우기'}>{'레이어 ' + (i + 1)}</Chip>
        ))}
      </div>
    );
  },
};
