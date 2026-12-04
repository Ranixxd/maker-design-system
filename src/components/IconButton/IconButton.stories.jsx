import IconButton from './IconButton';
import Button from '../Button/Button';

export default {
  title: 'Components/IconButton',
  component: IconButton,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
아이콘만 있는 정사각형 버튼. 텍스트 없이 아이콘 하나로 액션을 나타낼 때 사용한다.

**사용 규칙**
- 반드시 \`aria-label\`을 지정한다.
- Button과 나란히 놓을 때는 같은 size를 쓴다. 같은 size면 높이가 같다.
- 나란히(또는 한 묶음으로 쌓여) 놓인 버튼은 별도 언급이 없는 이상 동일한 크기를 적용한다. 자세한 규칙은 Button 문서 "나란히 놓인 버튼".
- 그림자를 적용하지 않는다. 떠 있는 버튼이어도 사용처가 \`box-shadow\`를 더하지 않는다. 배경에 묻히면 \`outline\`을 쓴다.
- 아이콘 색(\`color\`)을 덮어쓰지 않는다. 배경 없는 variant의 hover·pressed 표시가 같이 사라진다.

| variant | 쓰는 곳 |
|---|---|
| \`neutral\` | 기본형. Topbar·닫기 버튼 등 |
| \`neutral-weak\` | 리스트 행의 삭제처럼 콘텐츠 옆의 보조 동작 |
| \`secondary\` | 중간 강조 |
| \`primary\` | 가장 강한 강조 |
| \`outline\` | 대체제다(아래 "variant 고르기") |

**variant 고르기**
되도록 \`primary\`·\`secondary\`·\`neutral\` 안에서 고른다. \`outline\`은 neutral로는 버튼으로 읽히지 않고,
secondary를 쓰기에는 기본 기능일 때만 쓴다(편집기 항목 행의 사진 업로드·색 선택·편집).

**뒤로 가기**
- 아이콘은 \`ArrowLeft\`다. \`ChevronLeft\`·\`ChevronRight\`는 더보기·펼치기로 읽혀 뒤로 가기에 쓰지 않는다
- \`neutral\`이다. 헤더(제목 행) 안이든, 뒤로 가기 혼자 상단 한 행을 차지하든(상세·완료 화면) 같다
- 이미지 위에 겹쳐 표시하지 않는다. 첫 이미지를 가린다

**로딩**
\`loading\`을 주면 아이콘 영역에 스피너가 표시되고 누를 수 없다. 비활성(disabled)이 아니라 작업이 진행 중인 상태다.

**상태**
- 배경 없는 \`neutral\`·\`neutral-weak\`는 hover·pressed를 배경이 아니라 아이콘 색으로 보인다. \`neutral\`은 옅어지고, \`neutral-weak\`는 진해진다.
- 배경이 있는 \`primary\`·\`secondary\`·\`outline\`은 오버레이 한 겹으로 보인다.
- 터치 기기에서는 hover 표시가 없고 눌림만 보인다.
        `,
      },
    },
  },
  argTypes: {
    icon: { control: 'text', description: '등록된 아이콘 이름 (Icon 컴포넌트 참고 — 목록에 없으면 렌더링되지 않는다)' },
    size: {
      control: 'radio',
      options: ['sm', 'md'],
      description: '같은 size의 Button과 높이가 같다',
    },
    variant: {
      control: 'radio',
      options: ['neutral', 'neutral-weak', 'secondary', 'primary', 'outline'],
    },
    loading: { control: 'boolean', description: '스피너를 표시하고 누르지 못하게 한다' },
  },
};

export const Default = {
  args: { icon: 'X', size: 'md', variant: 'neutral', 'aria-label': '닫기' },
};

export const AllVariants = {
  name: 'Variant 비교',
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: 'flex', gap: 'var(--spacing-2)', alignItems: 'center' }}>
      <IconButton icon="Palette" size="md" variant="neutral"   aria-label="neutral" />
      <IconButton icon="Palette" size="md" variant="neutral-weak" aria-label="neutral-weak" />
      <IconButton icon="Palette" size="md" variant="secondary" aria-label="secondary" />
      <IconButton icon="Palette" size="md" variant="primary"   aria-label="primary" />
      <IconButton icon="Palette" size="md" variant="outline"   aria-label="outline" />
    </div>
  ),
};

export const AllSizes = {
  name: '사이즈 비교 (neutral)',
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: 'flex', gap: 'var(--spacing-2)', alignItems: 'center' }}>
      <IconButton icon="X" size="sm" aria-label="닫기 sm" />
      <IconButton icon="X" size="md" aria-label="닫기 md" />
    </div>
  ),
};

export const WithButtonComparison = {
  name: 'Button과 높이 비교',
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: 'flex', gap: 'var(--spacing-2)', alignItems: 'center' }}>
      <Button variant="secondary" size="sm">취소</Button>
      <IconButton icon="X"    size="sm" aria-label="닫기 sm" variant="neutral" />
      <Button variant="primary" size="md">확인</Button>
      <IconButton icon="Plus" size="md" aria-label="추가 md" variant="neutral" />
    </div>
  ),
};

export const CommonUsages = {
  name: '자주 쓰는 아이콘들',
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: 'flex', gap: 'var(--spacing-2)', alignItems: 'center' }}>
      <IconButton icon="X"               size="md" aria-label="닫기" />
      <IconButton icon="Menu"            size="md" aria-label="메뉴" />
      <IconButton icon="Plus"            size="md" aria-label="추가" />
      <IconButton icon="ArrowLeft"       size="md" aria-label="뒤로" />
      <IconButton icon="ChevronRight"    size="md" aria-label="앞으로" />
      <IconButton icon="MoreHorizontal"  size="md" aria-label="더보기" />
    </div>
  ),
};

export const Loading = {
  name: '로딩',
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: 'flex', gap: 'var(--spacing-2)', alignItems: 'center' }}>
      <IconButton icon="Trash2" size="sm" variant="neutral-weak" aria-label="삭제" />
      <IconButton icon="Trash2" size="sm" variant="neutral-weak" aria-label="삭제 중" loading />
      <IconButton icon="Trash2" size="md" variant="neutral" aria-label="삭제 중" loading />
      <IconButton icon="Trash2" size="md" variant="primary" aria-label="삭제 중" loading />
    </div>
  ),
};

/* Storybook에서 :hover를 고정할 수 없어 위 두 행은 상태 토큰을 직접 입힌 견본이고,
   마지막 행은 실제로 hover하고 누르는 버튼이다 */
const stateRow = (variant, colors) => (
  <div style={{ display: 'flex', gap: 'var(--spacing-2)', alignItems: 'center' }}>
    <span className="text-label-sm" style={{ width: 96, color: 'var(--color-text-secondary)' }}>{variant}</span>
    {colors.map(([label, color]) => (
      <IconButton key={label} icon="X" size="md" variant={variant} aria-label={`${variant} ${label}`} style={color ? { color } : undefined} />
    ))}
  </div>
);

export const IconStates = {
  name: '상태 (배경 없는 버튼)',
  parameters: {
    controls: { disable: true },
    docs: { description: { story: '배경 없는 neutral·neutral-weak는 hover·pressed를 아이콘 색으로 보인다. 예시는 왼쪽부터 기본·hover·pressed, 마지막 행은 직접 hover하고 눌러 본다.' } },
  },
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-3)' }}>
      {stateRow('neutral', [['기본'], ['hover', 'var(--color-icon-hover)'], ['pressed', 'var(--color-icon-pressed)']])}
      {stateRow('neutral-weak', [['기본'], ['hover', 'var(--color-icon-secondary)'], ['pressed', 'var(--color-icon-default)']])}
      <div style={{ display: 'flex', gap: 'var(--spacing-2)', alignItems: 'center' }}>
        <span className="text-label-sm" style={{ width: 96, color: 'var(--color-text-secondary)' }}>올려 보기</span>
        <IconButton icon="X" size="md" variant="neutral" aria-label="neutral 올려 보기" data-testid="ib-neutral-live" />
        <IconButton icon="X" size="md" variant="neutral-weak" aria-label="neutral-weak 올려 보기" data-testid="ib-weak-live" />
        <IconButton icon="X" size="sm" variant="neutral" aria-label="neutral sm 올려 보기" />
      </div>
    </div>
  ),
};
