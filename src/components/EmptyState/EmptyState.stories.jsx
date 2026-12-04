import EmptyState from './EmptyState';

export default {
  title: 'Components/EmptyState',
  component: EmptyState,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
목록·내용이 들어갈 영역이 비었을 때 그 영역을 채우는 부품.

**규칙**
- 설명글 + 버튼 조합이다. 버튼은 없어도 된다. 제목·아이콘은 넣지 않는다.
- 목록이 비었다가 차도 높이가 크게 흔들리지 않게 늘 일정한 최소 높이를 차지한다.

**같은 부품으로 보여 주는 것**
- 비었을 때: "아직 보관한 테마가 없어요."
- 불러오는 중: "불러오는 중…" (버튼 없음)
- 못 불러왔을 때: "목록을 불러오지 못했어요." (필요하면 "다시 시도" 버튼)
- 로그인이 필요할 때: "보관하려면 로그인이 필요해요." + 로그인 버튼

**버튼**
\`action={{ label, onClick, ... }}\`으로 이름과 동작만 넘긴다. 모양은 부품이 정한다.
그 밖의 속성(id, loading, disabled)은 그대로 Button에 넘어간다.
        `,
      },
    },
  },
  argTypes: {
    description: { control: 'text' },
  },
  decorators: [(Story) => <div style={{ maxWidth: 360, border: '1px dashed var(--color-border-default)' }}><Story /></div>],
};

export const Default = {
  name: '설명글만',
  args: { description: '아직 보관한 테마가 없어요.' },
};

export const WithAction = {
  name: '설명글 + 버튼',
  args: { description: '보관하려면 로그인이 필요해요.', action: { label: '구글로 로그인', onClick: () => {} } },
};

export const Loading = {
  name: '불러오는 중',
  args: { description: '불러오는 중…' },
};

export const LoadError = {
  name: '못 불러왔을 때',
  args: { description: '목록을 불러오지 못했어요.', action: { label: '다시 시도', onClick: () => {} } },
};
