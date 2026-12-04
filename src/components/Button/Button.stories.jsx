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
버튼은 주요 액션을 실행하는 요소다. 텍스트 레이블을 쓰며 아이콘 포함 케이스는 없다. 대신 이미지는 넣을 수 있다(아래 "이미지").

**사용 규칙**
- \`primary\` — **페이지당 하나만**. 가장 중요한 CTA에만 사용한다.
- \`secondary\` — 취소·보조 액션. primary와 나란히 배치할 때 사용한다.
- \`neutral\` — 강조가 불필요한 액션 (예: "더보기", "건너뛰기").
- \`accent\` — neutral과 함께 쓰이며 다음 프로세스 진행을 유도한다.
- \`critical\` — 계정 삭제처럼 DB에서 데이터가 영구적으로 삭제되어 되돌릴 수 없는 일을 실행하는 버튼에만 사용한다. 쉽게 되돌릴 수 있는 삭제 액션에는 쓰지 않는다.
- \`payment\` — 구독하기·결제하기처럼 금액을 지불하는 버튼에 사용한다. 그 외 다른 기능에 시선을 집중시키기 위해 사용하지 않는다.
- \`quiet\` — 주된 프로세스보다는 부가 기능(예: 테마 편집기의 아이콘 모두 적용 버튼)에 사용한다.
  - \`quiet\`은 크기가 하나다. \`size\`를 줘도 바뀌지 않는다.

**나란히 놓인 버튼**
- 나란히 놓인 버튼은 별도 언급이 없는 이상 동일한 크기와 너비를 적용한다.
- 세로로 쌓인 버튼도 마찬가지다. 동일한 크기와 너비를 적용한다.

**너비 규칙**
- \`auto\`(내용만큼) 또는 컨테이너를 꽉 채우는 값만 적용한다.

**링크**
- 다른 페이지로 가는 버튼은 \`href\`를 준다. 모양은 그대로이고 \`<a>\`로 그려진다(MenuItem의 href와 같다).
- onClick으로 주소를 바꾸지 않는다. 크롤러가 따라가지 못하고, 새 탭 열기·주소 복사가 안 된다.
- 예: 템플릿 첫 화면의 공식 템플릿 [더보기]. Title의 action에 href를 준다(Title이 Button에 그대로 넘긴다).

**상태 규칙**
- \`disabled\` — 조건 불만족으로 누를 수 없는 상태.
- \`loading\` — 버튼을 눌러 부른 기능이 바로 끝나지 않으면, 누른 그 버튼이 로딩 상태가 된다(예: 삭제 버튼 클릭 → 삭제 호출 지연 → 삭제 버튼 로딩). submit에만 쓰는 것이 아니다.
  - 기본은 레이블이 사라지고 스피너만 돈다. 금방 끝나는 로딩에 쓴다. 버튼 너비는 그대로다.
  - 로딩이 길어 이탈할 수 있으면 \`loadingText\`에 하는 일을 준다(예: "공유 링크 만드는 중"). 스피너 옆에 텍스트가 보이고 이미지(\`image\`)는 숨는다. 버튼 너비는 로딩 전후로 같다.
  - 다중 클릭을 막는다.
  - \`disabled\`처럼 비활성으로 보인다.

**이미지**
- 이모지만으로 표현할 수 없는 특수한 경험을 표현할 때만 쓴다(예: 공유하기에 선물 이미지를 붙여 공유를 선물처럼 보이게 한다). 아무 버튼에나 붙이는 꾸밈이 아니다.
- \`image\`에 이미지 URL을 준다. 기본은 레이블 뒤(\`imagePosition="end"\`), 앞에 두려면 \`"start"\`. 너비는 이미지 비율대로 정해진다.
- 이미지는 **표시 높이의 3배 이상**으로 만든다(md면 72px 이상). 그보다 훨씬 크게 두지 않는다.
- 이미지에 뜻을 담지 않는다. 뜻은 레이블이 전하고, 이미지는 스크린 리더에서 빠진다.

**배경·테두리 없는 버튼(neutral·accent)**
- hover·pressed를 배경이 아니라 텍스트 색으로 보인다. 사용처가 \`color\`를 덮어쓰면 상태색도 사라지니 덮지 않는다.
- 터치 기기에서는 hover 표시가 없고 눌림만 보인다.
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
      description: '`sm` · `md`. 공간이 제한된 인라인 영역에는 `sm`.',
    },
    disabled: {
      control: 'boolean',
      description: '조건 불만족으로 누를 수 없는 상태.',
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
      description: { story: 'primary와 함께 배치되는 보조 버튼.' },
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
        story: 'neutral과 함께 쓰이며 다음 프로세스 진행을 유도하는 버튼.',
      },
    },
  },
};

export const Critical = {
  args: { variant: 'critical', size: 'md', children: '계정 삭제' },
  parameters: {
    docs: {
      description: {
        story: '데이터가 영구 삭제되어 되돌릴 수 없는 일을 실행하는 버튼.',
      },
    },
  },
};

export const Payment = {
  args: { variant: 'payment', size: 'md', children: '월 900원으로 구독하기' },
  parameters: {
    docs: {
      description: {
        story: '금액을 지불하는 버튼.',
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
        story: '조건 불만족 상태. hover·pressed에 반응하지 않는다.',
      },
    },
  },
};

export const Loading = {
  args: { variant: 'primary', size: 'md', children: '확인', loading: true },
  parameters: {
    docs: {
      description: {
        story: '누른 버튼이 기능 호출을 기다리는 상태 (예: 삭제 → 삭제 호출 지연 → 삭제 버튼 로딩). 레이블이 사라지고 스피너만 돈다. 다중 클릭을 막는다.',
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
        story: '로딩이 길어 이탈할 수 있을 때. \`loadingText\`를 주면 스피너 옆에 하는 일이 보인다. 너비는 같고 이미지는 로딩 중에 숨는다.',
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

/* 스토리북에 :hover를 고정하는 도구가 없어 위 두 행은 상태 토큰을 직접 입힌 견본, 마지막 행은 실제로 hover·pressed를 확인하는 버튼이다 */
export const TextStates = {
  name: '상태 (배경 없는 버튼)',
  parameters: {
    controls: { disable: true },
    docs: { description: { story: 'neutral·accent는 hover·pressed를 텍스트 색으로 보인다.' } },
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
