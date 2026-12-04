import Disclosure from './Disclosure';

export default {
  title: 'Components/Disclosure',
  component: Disclosure,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
제목 텍스트를 누르면 아래로 짧은 안내가 펼쳐지는 작은 토글. 내용을 펼칠 뿐이고, 켜고 끄는 설정은 Switch다.

**언제 쓰나**: 본문 옆에 붙는 보조 안내, 그리고 페이지 맨 아래 푸터처럼 질문이 많이 쌓이는 곳.
**Accordion과 가르기**: 질문이 몇 개뿐이고 그 자체가 읽을거리면 Accordion, 많이 쌓이거나 부가 안내면 이것을 쓴다. 한 목록 안에서 둘을 섞지 않는다.

**여러 개를 나열할 때**는 부모 컨테이너가 간격을 spacing-4로 둔다.

**내용 영역(\`children\`)에는 무엇이든 넣는다.** 리스트나 이미지처럼 자체 스타일이 있는 것은 텍스트 스타일·색을 스스로 정한다.

**배치는 둘이다.** 기본은 본문 옆 안내나 푸터에 놓이는 한 줄이다. 편집 패널처럼 행이 이어진 리스트 안에 놓일 때는 \`full\`을 준다. 제목의 클릭 영역이 행 끝까지 늘어난다.
행 사이 구분선은 리스트가 긋는다. 그 밖의 배치(바깥 여백, 가운데 정렬)는 사용처 className으로 한다.

**내용은 닫혀 있어도 DOM에 남는다.** 검색 엔진이 읽는다.

**쓰지 않는 곳**: 눌러서 다른 화면으로 가는 것(링크), 켜고 끄는 것(Switch).
        `,
      },
    },
  },
  argTypes: {
    title: { control: 'text' },
    defaultOpen: { control: 'boolean' },
    full: { control: 'boolean' },
    open: { description: '열림을 사용처가 제어할 때 준다. `onToggle`과 함께 준다. 주지 않으면 부품이 자체 상태로 연다.' },
    onToggle: { description: '바뀐 열림 값(true/false)을 받는다.' },
  },
};

export const Default = {
  name: '기본',
  args: { title: '다운로드 창이 안 떠요', children: '휴대폰의 파일 앱에서 받은 파일을 살펴봐주세요.' },
};

export const Opened = {
  name: '열린 상태(defaultOpen)',
  args: {
    title: '다운로드 창이 안 떠요',
    defaultOpen: true,
    children: (
      <>
        <p>휴대폰의 파일 앱에서 받은 파일을 살펴봐주세요.</p>
        <p>다른 앱 안에서 사이트를 열었다면 다운로드 창이 뜨지 않을 수 있어요. 크롬이나 사파리에서 열어주세요.</p>
      </>
    ),
  },
};

export const List = {
  name: '여러 개 나열',
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 'var(--spacing-4)' }}>
      <Disclosure title="사이트 이용은 무료인가요">네, 무료예요.</Disclosure>
      <Disclosure title="만든 테마를 공유해도 되나요">네, 공유와 유료 판매 모두 가능해요.</Disclosure>
      <Disclosure title="테마는 몇 개까지 저장할 수 있나요">계정 하나에 3개까지 저장할 수 있어요.</Disclosure>
      <Disclosure title="아이폰은 어떻게 적용하나요">완료 화면에 나오는 순서대로 따라 하면 돼요.</Disclosure>
    </div>
  ),
};

const Row = ({ children }) => (
  <div className="text-body-md" style={{ padding: 'var(--spacing-2) 0', color: 'var(--color-text-default)' }}>{children}</div>
);

export const Full = {
  name: '리스트 안(full)',
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ maxWidth: 360 }}>
      <Row>채팅방 배경</Row>
      <div style={{ borderTop: '1px solid var(--color-border-subtle)', borderBottom: '1px solid var(--color-border-subtle)' }}>
        <Disclosure full title="더 많은 아이콘" defaultOpen>
          <Row>알림 아이콘</Row>
          <Row>설정 아이콘</Row>
        </Disclosure>
      </div>
      <Row>말풍선</Row>
    </div>
  ),
};
