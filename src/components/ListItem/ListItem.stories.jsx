import ListItem from './ListItem';
import Icon from '../Icon/Icon';

export default {
  title: 'Components/ListItem',
  component: ListItem,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
리스트 항목 컴포넌트. 두 가지 variant가 있다.

**variant 선택**
- \`normal\` — 사이드바 메뉴, 설정 항목처럼 세로로 나열되는 리스트에 사용한다
- \`box\` — 이미지 불러오기 / 직접 만들기처럼 사용자가 선택하는 옵션 카드에 사용한다. 카드 사이 간격 8은 사용처가 둔다. 페이지 이동(링크)은 \`onClick\`이 아니라 \`href\`를 사용한다

**size (normal에서만)**
- \`md\`: Drawer·설정처럼 항목이 몇 개 안 되는 리스트
- \`sm\`: 한 줄짜리 항목이 여럿 쌓이는 리스트(내 테마 목록). 부제(\`sub\`)는 넣지 않는다

**media (오른쪽 이미지)**
카드 오른쪽에 이미지를 두려면 \`media\`에 넘긴다(말풍선 만들기의 애니메이션 이미지). 크기는 사용처가 정하고,
항목 폭이 좁아져도 줄어들지 않는다. 화살표·뱃지 같은 작은 것은 \`trailing\`이다.

**trailing**
- \`"chevron"\` — 다음 화면으로 이동할 때
- ReactNode — 뱃지, 스위치 등
- 없음 — 왼쪽 콘텐츠만 둔다
        `,
      },
    },
  },
  argTypes: {
    variant: {
      control: 'radio',
      options: ['normal', 'box'],
    },
    size: { control: 'radio', options: ['md', 'sm'], description: 'normal에서만' },
    label: { control: 'text' },
    sub: { control: 'text', description: 'box variant에서 주로 사용하는 부가 설명' },
    trailing: { control: 'text', description: '"chevron" 또는 ReactNode' },
    href: { control: 'text', description: '페이지 이동(링크)은 `onClick`이 아니라 `href`를 사용한다' },
  },
};

export const NormalWithChevron = {
  name: 'Normal — chevron',
  args: {
    variant: 'normal',
    label: '테마 설정',
    trailing: 'chevron',
  },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 320 }}>
        <Story />
      </div>
    ),
  ],
};

export const NormalWithIcon = {
  name: 'Normal — 아이콘 + chevron',
  render: (args) => (
    <div style={{ maxWidth: 320 }}>
      <ListItem
        {...args}
        icon={<Icon name="Palette" size="md" />}
        trailing="chevron"
      />
    </div>
  ),
  args: { variant: 'normal', label: '테마 설정' },
};

export const NormalList = {
  name: 'Normal — 사이드바 메뉴 예시',
  parameters: { controls: { disable: true } },
  render: () => {
    const items = [
      { icon: 'Home', label: '홈' },
      { icon: 'Palette', label: '테마 편집' },
      { icon: 'Bell', label: '공지사항' },
      { icon: 'Info', label: '앱 정보' },
    ];
    return (
      <div style={{ maxWidth: 320, padding: 'var(--spacing-2) 0' }}>
        {items.map((item) => (
          <ListItem
            key={item.label}
            variant="normal"
            icon={<Icon name={item.icon} size="md" />}
            label={item.label}
            trailing="chevron"
            onClick={() => {}}
          />
        ))}
      </div>
    );
  },
};

export const Box = {
  name: 'Box — 기본',
  args: {
    variant: 'box',
    label: '이미지 불러오기',
    sub: '갤러리에서 이미지를 선택해요',
  },
  render: (args) => (
    <div style={{ maxWidth: 320 }}>
      <ListItem {...args} icon={<Icon name="Upload" size="md" />} onClick={() => {}} />
    </div>
  ),
};

export const BoxOptionGroup = {
  name: 'Box — 선택 옵션 그룹 예시',
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ maxWidth: 320, display: 'flex', flexDirection: 'column', gap: 'var(--item-gap)' }}>
      <ListItem
        variant="box"
        icon={<Icon name="Upload" size="md" />}
        label="이미지 불러오기"
        sub="갤러리에서 이미지를 선택해요"
        onClick={() => {}}
      />
      <ListItem
        variant="box"
        icon={<Icon name="Pencil" size="md" />}
        label="이미지 직접 만들기"
        sub="캔버스에서 말풍선을 꾸며요"
        onClick={() => {}}
      />
    </div>
  ),
};
