import { useState } from 'react';
import ChipGroup from './ChipGroup';

const KINDS = [
  { value: 'all', label: '전체' },
  { value: 'white', label: '하양' },
  { value: 'black', label: '검정' },
  { value: 'pink', label: '분홍' },
  { value: 'blue', label: '파랑' },
];
const SNS = [
  { value: 'blog', label: '블로그' },
  { value: 'postype', label: '포스타입' },
  { value: 'x', label: 'X' },
  { value: 'instagram', label: 'Instagram' },
  { value: 'threads', label: 'Threads' },
  { value: 'pinterest', label: 'Pinterest' },
  { value: 'discord', label: 'Discord' },
  { value: 'tiktok', label: 'TikTok' },
  { value: 'youtube', label: 'YouTube' },
  { value: 'pixiv', label: 'pixiv' },
];

export default {
  title: 'Components/ChipGroup',
  component: ChipGroup,
  tags: ['autodocs'],
  argTypes: {
    items: { description: '`[{ value, label }]` 배열.' },
    value: { description: '선택된 값. `allowEmpty`면 선택 해제 상태로 `null`일 수 있다.' },
  },
  parameters: {
    docs: {
      description: {
        component: `
칩 그룹. \`Chip\` 여럿을 한 행으로 담고 그중 하나를 선택하는 컨테이너다. 칩 하나는 Chip 문서에 있다.

**언제 쓰나**
- 항목 수가 늘어날 수 있는 선택. 2~3개로 고정된 전환은 \`SegmentedControl\`이다
- 이미지·색 타일을 선택하는 행은 \`SelectRow\`(\`ColorPalette\`)다. 텍스트 레이블로 선택하면 이것이다
- 다중 선택을 쓰는 곳은 아직 없다. 이 부품은 선택이 늘 하나 이하다

**규칙**
- 넘치면 가로 스크롤한다. 줄바꿈하지 않는다
- 행 양 끝 여백은 \`inset\`(기본 16)이다. 부모 컨테이너가 좌우 여백을 또 주지 않는다. 카드처럼 이미 여백이 있는 안쪽이면 \`inset={0}\`
- 끝 여백은 padding이 아니라 빈 스페이서 요소로 둔다. 아이폰에서 마지막 칩이 잘린다(SelectRow와 같다)

**\`allowEmpty\`: 선택하지 않는 것도 유효한 값일 때**
- 켜면 선택된 칩을 다시 누를 때 선택 해제된다(\`onChange(null)\`). 끄면 늘 하나가 선택된 전환이다
- 예: 프로필 SNS 종류. 선택하지 않으면 SNS가 없고, 그 아래 계정명·주소 입력 필드도 숨는다
- 선택 해제 상태에 딸린 필드가 있으면 사용처가 숨긴다. 무엇이 해제됐는지가 화면에서 드러나야 한다
        `,
      },
    },
  },
};

export const Default = {
  name: '기본(늘 하나 선택)',
  parameters: { controls: { disable: true } },
  render: () => {
    const [v, setV] = useState('all');
    return <ChipGroup label="색" items={KINDS} value={v} onChange={setV} />;
  },
};

export const AllowEmpty = {
  name: '선택 해제 가능(allowEmpty)',
  parameters: { controls: { disable: true } },
  render: () => {
    const [v, setV] = useState(null);
    return (
      <div>
        <ChipGroup label="SNS" items={SNS} value={v} onChange={setV} allowEmpty />
        <p className="text-body-sm" style={{ padding: '0 var(--spacing-4)', color: 'var(--color-text-secondary)' }}>
          {v ? `고른 것: ${v}` : '안 고름'}
        </p>
      </div>
    );
  },
};

export const NoInset = {
  name: '카드 안(inset 0)',
  parameters: { controls: { disable: true } },
  render: () => {
    const [v, setV] = useState('x');
    return (
      <div style={{ padding: 'var(--spacing-6)', border: '1px solid var(--color-border-subtle)', borderRadius: 'var(--radius-2xl)' }}>
        <ChipGroup label="SNS" items={SNS} value={v} onChange={setV} allowEmpty inset={0} />
      </div>
    );
  },
};
