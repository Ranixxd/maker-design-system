import Button from './Button';
import giftPng from './story-gift.png';

export default {
  title: 'Components/Button',
  component: Button,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
버튼은 주요 액션을 트리거하는 인터랙티브 요소입니다. 텍스트 레이블을 쓰며 아이콘 포함 케이스는 없다. 대신 이미지는 넣을 수 있다(아래 "이미지").

**사용 규칙**
- \`primary\` — **페이지당 하나만**. 가장 중요한 CTA에만 사용한다.
- \`secondary\` — 취소·보조 액션. primary와 나란히 배치할 때 사용한다.
- \`neutral\` — 강조가 불필요한 액션 (예: "더보기", "건너뛰기").
- \`accent\` — neutral과 함께 쓰이며 다음 프로세스 진행을 유도. accent 색상으로 시선을 끈다.
- **그림자를 넣지 않는다** (2026-09-25). 쓰는 쪽이 \`box-shadow\`를 따로 얹지 않는다. 배경에 묻히면 그림자가 아니라 variant를 바꾼다(IconButton이면 \`outline\`).
- \`critical\` — **되돌릴 수 없는 일을 실행하는 단추** (2026-10-29). 계정 삭제처럼 지우면 돌아오지 않는 것. 그 화면의 마지막 단추 하나에만 쓰고, 무엇이 사라지는지 단추 앞에서 먼저 알린다. 되돌릴 수 있는 지우기·빼기에는 쓰지 않는다.
- \`payment\` — **돈을 내는 단추에만** (2026-11-12). 구독하기·결제하기처럼 값을 치르는 단추. 기능 단추(\`primary\`)와 무게가 달라 \`bg-accent\` 면에 \`text-onaccent\` 글자로 가른다. 결제 화면의 단추 하나에만 쓰고, 다른 기능에 시선을 끌려고 빌려 쓰지 않는다. 눌림·disabled·loading은 primary와 같다.
- \`quiet\` — **흐름 밖의 부가 기능에만** (2026-09-18). 프롬프트 복사, 모르겠어요(안내 부르기)처럼 주된 일이 아닌 것. 흰 바탕에 얇은 테두리이고 sm보다 한 단 작아(26px) 글 줄에 섞여도 튀지 않는다. 주된 일을 이 모양으로 두면 정작 눌러야 하는 것이 눈에 안 들어온다.

**나란히 놓인 버튼 (2026-09-25)**
- 나란히 놓인 버튼은 따로 정한 것이 없으면 **늘 같은 크기(size)·같은 너비 정책**을 쓴다. 한쪽만 sm이거나, 한쪽만 꽉 채우고 한쪽은 내용만큼이면 안 된다
- 세로로 쌓여도 한 묶음이면 같다(떠 있는 [+]와 그 위 맨 위로). Button과 IconButton이 섞여도 같은 크기 단계를 쓴다(sm 36·md 48)
- 크기를 다르게 두려면 그 이유를 쓰는 쪽에 적는다

**너비 규칙**
- \`auto\`(내용만큼) 또는 컨테이너를 꽉 채우는 값만 쓴다. 고정 px 값을 주면 화면·컨테이너마다 버튼 크기가 따로 놀아 전체 일관성을 지키기 힘들어진다.

**링크 (2026-09-25)**
- 다른 페이지로 가는 단추는 \`href\`를 준다. 모양은 그대로이고 \`<a>\`로 그려진다(MenuItem의 href와 같다)
- onClick으로 주소를 바꾸지 않는다. 크롤러가 따라가지 못하고, 새 탭 열기·주소 복사가 안 된다
- 예: 카톡테마 메이커 템플릿 첫 화면의 공식 템플릿 [더보기]. Title의 action에 href를 준다(Title이 Button에 그대로 넘긴다). 사이트 안에서 공식 페이지로 가는 길이 이 링크다

**상태 규칙**
- \`disabled\` — 조건 불만족으로 트리거 불가한 상태. 개체 불투명도(opacity 0.5)로 표현.
- \`loading\` — 버튼을 눌러 부른 기능이 바로 끝나지 않으면, 누른 그 버튼이 로딩 상태가 된다 (예: 삭제 버튼 클릭 → 삭제 호출이 지연됨 → 삭제 버튼이 로딩). submit에만 쓰는 것이 아니다 (2026-09-11에 넓혔다).
  - 기본은 레이블이 사라지고 스피너만 돈다. 금방 끝나는 로딩에 쓴다. 로딩 상태에 집중하게 하려는 것이다. 레이블은 투명하게 자리만 남아서 버튼 너비는 그대로다.
  - 로딩이 길어 이탈할 수 있으면, 하는 일을 레이블로 함께 보여 준다(스피너+레이블). \`loadingText\`에 하는 일을 준다(예: "공유 링크 만드는 중"). 스피너가 글자 왼쪽에 서고, 그림(\`image\`)은 숨는다. 버튼 너비는 레이블과 로딩 글자 중 긴 쪽에 맞춰 로딩 전후로 같다.
  - 다중 클릭을 막는다.
  - \`disabled\`와 같이 흐리게 보인다(2026-10-23 사용자). 로딩도 누를 수 없는 상태라 보기에도 비활성으로 읽혀야 한다.

**이미지 (2026-09-18)**

이모지만으로 표현할 수 없는 특수한 경험을 표현하기 위해 이미지를 활용할 수 있다.
예를 들어 공유하기는 선물 이미지와 함께 배치해, 공유를 선물처럼 기쁘게 하자는 의미를 만들 수 있다.
아무 버튼에나 붙이는 꾸밈이 아니다. 그 버튼만의 경험이 있을 때만 쓴다.

스펙
- \`image\`에 그림 주소를 준다. 기본은 글자 뒤(\`imagePosition="end"\`), 앞에 두려면 \`"start"\`.
- **높이는 크기마다 고정**이다: \`sm\` 20px, \`md\` 24px. **너비는 높이에 맞춰 그림 비율대로** 자동으로 정해진다.
- **PNG를 권장한다.** 배경이 투명해야 버튼 색 위에 자연스럽게 얹힌다. JPG는 배경이 네모로 남는다.
- 선명하게 보이도록 **표시 높이의 3배 이상**으로 만든다(md면 72px 이상). 너무 큰 원본은 버튼마다 받게 되므로 그보다 훨씬 크게 두지 않는다.
- 그림에 뜻을 담지 않는다. 뜻은 글자가 전하고, 그림은 낭독기에서 빠진다(\`alt=""\`).
- 로딩 중에는 글자와 함께 그림도 사라진다(\`loadingText\`를 줘도 같다).

**배경·테두리 없는 단추는 상태를 글자색으로 보인다 (2026-10-26)**
- \`neutral\`은 hover·pressed 때 배경 오버레이를 얹지 않고 글자가 한 단씩 옅어진다: \`text-default\` → hover \`text-hover\` → pressed \`text-pressed\`.
- 같은 모양인 \`accent\`도 따른다: \`text-accent\` → hover \`text-accent-hover\` → pressed \`text-accent-pressed\`.
- 면이 없는 단추에 \`bg-hover\`를 얹으면 없던 상자가 생겨 보여서다. 면이 있는 \`primary\`·\`secondary\`·\`quiet\`은 지금처럼 오버레이 한 겹이다.
- 눌림 97% 축소, 포커스 링, disabled·loading은 다른 변형과 같다. 쓰는 쪽이 \`color\`를 덮어쓰면 상태색도 같이 사라지니 덮지 않는다.
- 아래 "상태 (배경 없는 단추)"에서 세 상태를 나란히 본다.

**모바일 hover 처리**
\`@media (hover: none)\` 환경(터치 디바이스)에서는 hover 오버레이(neutral·accent는 hover 글자색)가 표시되지 않는다. 눌림은 보인다.
        `,
      },
    },
  },
  argTypes: {
    variant: {
      control: 'radio',
      options: ['primary', 'secondary', 'neutral', 'accent', 'quiet', 'critical', 'payment'],
      description: '버튼 스타일 계층',
    },
    size: {
      control: 'radio',
      options: ['sm', 'md'],
      description: '`sm` = height 36px / label-sm (13px·500) · `md` = height 48px / label-md (15px·500)',
    },
    disabled: {
      control: 'boolean',
      description: '조건 불만족 시 트리거 불가 상태. 색상 변경 없이 opacity 0.5로 표현한다.',
    },
    loading: {
      control: 'boolean',
      description: '눌러서 부른 기능이 지연되는 동안의 상태. 레이블이 사라지고 스피너만 돈다. 다중 호출 방지.',
    },
    loadingText: {
      control: 'text',
      description: '로딩이 길어 이탈할 수 있을 때만. 로딩 중 스피너 옆에 하는 일을 보인다.',
    },
    children: {
      control: 'text',
    },
  },
};

export const Primary = {
  args: { variant: 'primary', size: 'md', children: '확인' },
  parameters: {
    docs: {
      description: { story: '페이지당 하나만 사용. 가장 중요한 단일 CTA에만 배치한다.' },
    },
  },
};

export const Secondary = {
  args: { variant: 'secondary', size: 'md', children: '취소' },
  parameters: {
    docs: {
      description: { story: 'primary와 함께 배치되는 보조 버튼. bg-secondary fill 스타일.' },
    },
  },
};

export const Neutral = {
  args: { variant: 'neutral', size: 'md', children: '더보기' },
  parameters: {
    docs: {
      description: { story: '강조 없이 액션만 제공. 목록 더보기·건너뛰기 등에 사용.' },
    },
  },
};

export const Accent = {
  args: { variant: 'accent', size: 'md', children: '다음' },
  parameters: {
    docs: {
      description: {
        story: 'neutral과 함께 쓰이며 다음 프로세스 진행을 유도하는 버튼. accent 색상으로 시선을 끈다.',
      },
    },
  },
};

export const Critical = {
  args: { variant: 'critical', size: 'md', children: '계정 삭제' },
  parameters: {
    docs: {
      description: {
        story: '되돌릴 수 없는 일을 실행하는 단추. bg-critical 바탕에 text-oncritical 글자.',
      },
    },
  },
};

export const Payment = {
  args: { variant: 'payment', size: 'md', children: '월 900원으로 구독하기' },
  parameters: {
    docs: {
      description: {
        story: '돈을 내는 단추. bg-accent 바탕에 text-onaccent 글자.',
      },
    },
  },
};

export const Small = {
  args: { variant: 'primary', size: 'sm', children: '완료' },
  parameters: {
    docs: {
      description: { story: '공간이 제한된 인라인 영역에 사용한다.' },
    },
  },
};

export const WithImage = {
  name: '이미지',
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: 'flex', gap: 'var(--spacing-2)', alignItems: 'center', flexWrap: 'wrap' }}>
      <Button variant="secondary" size="md" image={giftPng}>친구에게 테마 공유하기</Button>
      <Button variant="secondary" size="sm" image={giftPng}>공유하기</Button>
      <Button variant="secondary" size="md" image={giftPng} loading>친구에게 테마 공유하기</Button>
    </div>
  ),
};

export const Disabled = {
  args: { variant: 'primary', size: 'md', children: '확인', disabled: true },
  parameters: {
    docs: {
      description: {
        story: '조건 불만족 상태. 색상 변경 없이 opacity 0.5로만 표현한다. hover·pressed 반응 없음.',
      },
    },
  },
};

export const Loading = {
  args: { variant: 'primary', size: 'md', children: '확인', loading: true },
  parameters: {
    docs: {
      description: {
        story: '누른 버튼이 기능 호출을 기다리는 상태 (예: 삭제 → 삭제 호출 지연 → 삭제 버튼 로딩). 레이블이 사라지고 스피너만 돌아 로딩에 집중하게 한다. 다중 클릭이 차단된다.',
      },
    },
  },
};

export const LoadingWithText = {
  name: '로딩 (하는 일 보이기)',
  parameters: {
    controls: { disable: true },
    docs: {
      description: {
        story: '로딩이 길어 이탈할 수 있을 때. \`loadingText\`를 주면 스피너 옆에 하는 일이 보인다. 윗줄은 로딩 전, 아랫줄은 로딩 중이다. 너비가 같고, 그림은 로딩 중에 숨는다.',
      },
    },
  },
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-3)', maxWidth: 360 }}>
      <Button variant="secondary" size="md" image={giftPng} loadingText="공유 링크 만드는 중" style={{ width: '100%' }}>친구에게 테마 공유하기</Button>
      <Button variant="secondary" size="md" image={giftPng} loadingText="공유 링크 만드는 중" loading style={{ width: '100%' }}>친구에게 테마 공유하기</Button>
      <div style={{ display: 'flex', gap: 'var(--spacing-2)' }}>
        <Button variant="primary" size="sm" loadingText="공유 링크 만드는 중">링크 만들기</Button>
        <Button variant="primary" size="sm" loadingText="공유 링크 만드는 중" loading>링크 만들기</Button>
      </div>
    </div>
  ),
};

export const AllVariants = {
  name: '모든 Variant 비교',
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: 'flex', gap: 'var(--spacing-3)', alignItems: 'center', flexWrap: 'wrap' }}>
      <Button variant="primary" size="md">Primary</Button>
      <Button variant="secondary" size="md">Secondary</Button>
      <Button variant="neutral" size="md">Neutral</Button>
      <Button variant="accent" size="md">Accent</Button>
      <Button variant="critical" size="md">Critical</Button>
      <Button variant="payment" size="md">Payment</Button>
      <Button variant="primary" size="sm">Small</Button>
      <Button variant="primary" size="md" disabled>Disabled</Button>
      <Button variant="primary" size="md" loading>Loading</Button>
    </div>
  ),
};

export const Quiet = {
  name: '부가 기능 (quiet)',
  parameters: { controls: { disable: true } },
  render: () => (
    <p className="text-body-md" style={{ color: 'var(--color-text-secondary)', maxWidth: 380 }}>
      인물 배경은 ChatGPT로 지울 수 있어요.{' '}
      <Button variant="quiet">프롬프트 복사</Button>
    </p>
  ),
};

/* 스토리북에는 :hover를 고정하는 도구가 없어서, 위 줄은 상태 토큰을 직접 입혀 그린 견본이고
   아래 줄은 실제로 올리고 눌러 보는 단추다 */
export const TextStates = {
  name: '상태 (배경 없는 단추)',
  parameters: {
    controls: { disable: true },
    docs: { description: { story: '배경·테두리 없는 neutral·accent는 hover·pressed를 배경이 아니라 글자색으로 보인다(2026-10-26). 윗줄은 기본·hover·pressed 색을 입힌 견본, 아랫줄은 직접 올리고 눌러 보는 단추다.' } },
  },
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-3)' }}>
      <div style={{ display: 'flex', gap: 'var(--spacing-3)', alignItems: 'center', flexWrap: 'wrap' }}>
        <Button variant="neutral" size="md">기본</Button>
        <Button variant="neutral" size="md" style={{ color: 'var(--color-text-hover)' }}>hover</Button>
        <Button variant="neutral" size="md" style={{ color: 'var(--color-text-pressed)' }}>pressed</Button>
      </div>
      <div style={{ display: 'flex', gap: 'var(--spacing-3)', alignItems: 'center', flexWrap: 'wrap' }}>
        <Button variant="accent" size="md">기본</Button>
        <Button variant="accent" size="md" style={{ color: 'var(--color-text-accent-hover)' }}>hover</Button>
        <Button variant="accent" size="md" style={{ color: 'var(--color-text-accent-pressed)' }}>pressed</Button>
      </div>
      <div style={{ display: 'flex', gap: 'var(--spacing-3)', alignItems: 'center', flexWrap: 'wrap' }}>
        <Button variant="neutral" size="md" data-testid="neutral-live">올려 보기</Button>
        <Button variant="neutral" size="sm">올려 보기 sm</Button>
        <Button variant="accent" size="md">올려 보기 accent</Button>
      </div>
    </div>
  ),
};
