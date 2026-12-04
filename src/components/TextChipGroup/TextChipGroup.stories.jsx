import { useState } from 'react';
import TextChipGroup from './TextChipGroup';
import ChipGroup from '../ChipGroup/ChipGroup';
import EditTray from '../EditTray/EditTray';

const TONES = [
  { value: 'plain', label: '진지함' },
  { value: 'game', label: '두근두근' },
];
const KINDS = [
  { value: 'all', label: '전체' },
  { value: 'shape', label: '도형' },
  { value: 'nature', label: '자연' },
  { value: 'letter', label: '글자' },
];
const TABS = [
  { value: 'pattern', label: '패턴' },
  { value: 'color', label: '색상' },
  { value: 'size', label: '크기' },
];

export default {
  title: 'Components/TextChipGroup',
  component: TextChipGroup,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
텍스트형 칩 그룹. 텍스트 레이블만 가운뎃점(·)으로 잇고 그중 하나를 선택한다. 칩 행(\`ChipGroup\`) 바로 아래에서 그 칩 안의 하위 옵션을 선택하는 영역에 쓴다.

**언제 쓰나**
- 결과가 갈리는 **종류**를 선택할 때 쓴다. 선택하면 아래 본문에 표시되는 내용 자체가 달라진다(패턴 종류, 자막의 말투)
- 선택된 요소에 딸린 **꾸밈 옵션**(말꼬리 방향, 텍스트 색)은 스와치 행(\`SelectRow\`·\`ColorPalette\`)으로 선택한다. 종류를 스와치로, 꾸밈 옵션을 텍스트 칩으로 고르지 않는다
- 한 행에 모두 표시되는 옵션만 담는다. 가로 스크롤도 줄바꿈도 하지 않는다. 넘칠 것 같으면 이 부품이 맞는지부터 다시 본다

**사용처가 지킬 것**
- 항상 하나가 선택되어 있다. 초기값은 사용처가 준다
- 행 좌우 여백은 \`inset\`으로 정한다. 기본값이면 위 칩 행과 텍스트 시작 위치가 맞는다
- \`EditTray\` 안에서는 위아래 간격을 부품이 맞추므로 여백을 더 주지 않는다
- 그룹 이름 \`label\`을 꼭 준다(\`role="group"\`의 이름). 화면에는 보이지 않는다
- 옵션마다 버튼이고 선택된 항목은 \`aria-pressed\`다. 가운뎃점은 스크린 리더가 읽지 않는다
- \`items\`는 \`[{ value, label }]\` 배열이다
        `,
      },
    },
  },
};

export const Default = {
  name: '기본',
  parameters: { controls: { disable: true } },
  render: () => {
    const [v, setV] = useState('plain');
    return <TextChipGroup label="말투" items={TONES} value={v} onChange={setV} />;
  },
};

export const InTray = {
  name: '칩 행 아래(EditTray)',
  parameters: { controls: { disable: true } },
  render: () => {
    const [tab, setTab] = useState('pattern');
    const [kind, setKind] = useState('all');
    return (
      <div style={{ padding: '0 var(--spacing-5)', border: '1px dashed var(--color-border-default)' }}>
        <EditTray>
          <ChipGroup label="꾸밀 곳" items={TABS} value={tab} onChange={setTab} />
          {tab === 'pattern' && <TextChipGroup label="패턴 종류" items={KINDS} value={kind} onChange={setKind} />}
          <p className="text-body-sm" style={{ margin: 0, padding: '0 var(--spacing-4)', color: 'var(--color-text-secondary)' }}>
            {tab === 'pattern' ? `${KINDS.find((k) => k.value === kind).label} 패턴 목록` : '본문'}
          </p>
        </EditTray>
      </div>
    );
  },
};
