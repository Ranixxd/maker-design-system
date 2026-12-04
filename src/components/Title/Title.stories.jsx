import Title from './Title';

export default {
  title: 'Components/Title',
  component: Title,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
제목 한 줄. 페이지 상단, 모달 헤더, 본문 중간 섹션 어디에나 배치한다.

**size**
| 값 | 쓰는 곳 |
|---|---|
| \`lg\` | 페이지 헤더(템플릿 페이지 등) |
| \`md\` | 본문 큰 제목 |
| \`sm\` | 모달 헤더(LayerPopup), 본문 안 작은 제목(말풍선 만들기 1단계 등) |

**조합**
- \`icon\`: 제목 텍스트 바로 옆 아이콘 버튼. 도움말(?)처럼 제목에 딸린 것.
  도움말 내용은 누르면 LayerPopup으로 연다(icon은 버튼 속성만 받아 Popover를 달 수 없다). 제목 옆에 버튼을 따로 배치하지 않는다. 헤더끼리 위치가 어긋난다
- \`action\`: 제목 바로 옆 텍스트 버튼. 제목과 한 묶음인 동작(말풍선 복붙)
- \`description\`: 제목 아래 설명 한 줄. 페이지 헤더의 설명도 이것을 쓰고 따로 그리지 않는다

icon과 action은 위계가 갈린다. 더 중요한 기능을 action에 둔다.

**Title에 넣지 않는 것**: 페이지 헤더 오른쪽 끝에 놓이는 버튼(템플릿 페이지 [올리기] 등)은 제목과 묶이지 않는 별도 요소다. Title 밖에서 사용처가 배치한다.

**가운데 정렬(\`align="center"\`)**: 제목 텍스트와 아이콘·버튼이 한 묶음으로 가운데 정렬된다. 아이콘이 있으면 텍스트가 정중앙에서 조금 벗어난다.
텍스트가 정확히 정중앙이어야 하는 모달 헤더라면 아이콘을 Title에 넣지 않고 헤더 양옆 슬롯에 둔다(LayerPopup \`headerStart\`).
        `,
      },
    },
  },
  argTypes: {
    size: { control: 'radio', options: ['lg', 'md', 'sm'] },
    align: { control: 'radio', options: ['start', 'center'] },
    children: { control: 'text' },
    description: { control: 'text' },
    icon: { description: 'IconButton props 객체(`{ icon, \'aria-label\', onClick }` 등).' },
    action: { description: 'Button props 객체. 버튼 텍스트는 `label`로 준다(`{ label, onClick }`).' },
  },
  decorators: [(Story) => <div style={{ maxWidth: 420 }}><Story /></div>],
};

export const Default = { name: '기본', args: { children: '말풍선 만들기', size: 'md' } };

export const Sizes = {
  name: '크기',
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-4)' }}>
      <Title size="lg">템플릿</Title>
      <Title size="md">말풍선 만들기</Title>
      <Title size="sm">1단계</Title>
    </div>
  ),
};

export const WithIcon = {
  name: '아이콘',
  args: { children: '말풍선 만들기', icon: { icon: 'CircleHelp', 'aria-label': '말풍선 만들기 QnA' } },
};

export const WithAction = {
  name: '버튼',
  args: { children: '1단계', size: 'sm', action: { label: '말풍선 복붙💬', onClick: () => {} } },
};

export const WithDescription = {
  name: '설명',
  args: { children: '템플릿', size: 'lg', description: '다른 사람이 만든 테마를 가져와 고쳐 써요.' },
};

export const Center = {
  name: '가운데 정렬',
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-4)' }}>
      <Title align="center">테마 보관</Title>
      <Title align="center" icon={{ icon: 'CircleHelp', 'aria-label': '도움말' }}>말풍선 만들기</Title>
    </div>
  ),
};
