import { useState } from 'react';
import Accordion from './Accordion';

export default {
  title: 'Components/Accordion',
  component: Accordion,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
제목을 누르면 아래 내용이 열리는 항목. **텍스트가 길어 한 번에 다 보여주면 훑기 어려운 곳**에 쓴다
(자주 묻는 질문, 가이드의 긴 설명).

**여러 항목을 나열할 때**는 그냥 이어 붙인다. 붙이면 목록이 된다.
부모 컨테이너는 사용처가 만들고, 맨 위 항목의 상단 구분선이 필요하면 부모 컨테이너가 긋는다.
여러 항목이 동시에 열려도 된다. 하나만 열리게 하려면 \`open\`을 밖에서 제어한다(controlled).
\`open\`을 줄 때는 \`onToggle\`(다음 열림 값을 받는다)도 함께 준다. \`open\`을 주지 않으면 부품이 열림 상태를 들고, 초기값은 \`defaultOpen\`이다.

**내용은 닫혀 있어도 DOM에 남는다.** 감출 뿐이라 검색 엔진이 읽는다(자주 묻는 질문).

**쓰지 않는 곳**: 눌러서 다른 화면으로 가는 것. 그건 ListItem이나 링크다.
질문이 많이 쌓이는 곳이나 본문 곁의 짧은 보조 안내는 Disclosure를 쓴다.
        `,
      },
    },
  },
  argTypes: {
    title: { control: 'text' },
    defaultOpen: { control: 'boolean' },
  },
};

export const Default = {
  name: '기본',
  args: { title: '테마는 몇 개까지 저장할 수 있나요', children: '계정 하나에 3개까지 저장할 수 있어요.' },
};

export const Opened = {
  name: '열린 것',
  args: { title: '로그인을 꼭 해야 하나요', defaultOpen: true, children: '아니요. 만들고 내보내는 기능은 로그인 없이 쓸 수 있어요.' },
};

export const List = {
  name: '이어 붙인 목록',
  parameters: { controls: { disable: true } },
  render: () => (
    <div>
      <Accordion title="사이트 이용은 무료인가요">네, 무료예요.</Accordion>
      <Accordion title="만든 테마를 공유해도 되나요">네, 공유와 유료 판매 모두 가능해요.</Accordion>
      <Accordion title="테마는 몇 개까지 저장할 수 있나요">계정 하나에 3개까지 저장할 수 있어요.</Accordion>
    </div>
  ),
};

export const OnlyOne = {
  name: '하나만 열기',
  parameters: { controls: { disable: true } },
  render: () => {
    const [open, setOpen] = useState(0);
    const items = ['아이폰은 어떻게 적용하나요', '갤럭시는 어떻게 적용하나요', '파일이 안 보여요'];
    return (
      <div>
        {items.map((t, i) => (
          <Accordion key={t} title={t} open={open === i} onToggle={(next) => setOpen(next ? i : -1)}>
            {t}에 대한 답이 여기 들어간다.
          </Accordion>
        ))}
      </div>
    );
  },
};
