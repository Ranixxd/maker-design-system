import { useState } from 'react';
import TextField from './TextField';

export default {
  title: 'Components/TextField',
  component: TextField,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
텍스트 입력 필드. 레이블 · 필수 표시 · 힌트를 한 세트로 묶는다.

**구성**
- \`label\` — 생략 가능하지만 되도록 붙인다.
- \`required\` — 레이블 옆 점. 점은 시각적으로만 보이고 스크린 리더에는 input의 \`aria-required\`로 알린다.
- \`hint\` — 보조 설명·제약 조건을 적는다. ReactNode를 받는다. 규칙이 여럿이면 \`<ul>\`을 그대로 넘기고, 줄바꿈만 필요하면 \`<br />\`도 된다.

\`\`\`jsx
<TextField id="m_id" label="테마 고유 아이디" hint={(
  <ul>
    <li>자동으로 생성되며, 변경할 수 있어요.</li>
    <li>고유 아이디가 겹치면 기존 테마 파일이 덮어씌워져요.</li>
  </ul>
)} />
\`\`\`

- 설명은 필드 밖에 따로 배치하지 않고 \`hint\`에 둔다. MDS 필드가 아닌 곳(직접 만든 입력 필드)에만 따로 배치하고, 그때도 스타일은 hint와 같게 맞춘다.

**필드 안 버튼(\`action\`)**
- 한 줄 필드 오른쪽 끝에 버튼 하나를 배치한다. \`{ icon, 'aria-label', onClick }\`. 필드에 입력한 값을 바로 넣거나 보내는 버튼이다(냉장고 표정 직접 쓰기)
- 버튼은 하나뿐이다. 지우기(×)는 SearchField가 한다
- 버튼을 눌러도 필드의 포커스는 그대로다. 모바일 키보드가 내려갔다 올라오지 않는다
- Enter로도 같은 일을 하게 사용처가 \`onKeyDown\`을 단다. 한글 조합 중(\`isComposing\`)인 Enter는 거른다

**주의**
- \`id\`를 반드시 넘긴다. label의 \`htmlFor\`와 연결되어 레이블 클릭 시 포커스가 이동한다.
- 값 검증(필수값 미입력 등)은 필드 하단이 아니라 Toast로 안내한다.
- \`invalid\` — 어느 필드가 문제인지 필드 자체에 표시한다. 빈 필수 필드처럼 필드만 가리키면 될 때 쓰고, 안내 문구는 Toast나 모달 위 안내로 한다.
- \`error\` — 그 필드에서 **입력하는 순간** 알려야 할 문구(못 쓰는 문자를 입력했을 때 등). 필드 바로 아래 한 줄에 표시된다. 주면 \`invalid\`도 활성이 된다. \`hint\`는 지우지 않고 그 아래에 둔다(규칙 설명은 계속 읽혀야 한다). 스크린 리더에는 \`role="alert"\`와 \`aria-describedby\`로 알린다. 문구가 필요 없어지면 사용처가 \`error\`를 비운다.

**그 밖의 속성**
- \`ref\`는 input에 붙는다(모달을 열자마자 포커스).
- 위에 없는 속성(\`maxLength\`, \`disabled\`, \`onKeyDown\`, \`onCompositionStart\`·\`onCompositionEnd\`, \`autoComplete\` 등)은 input에 그대로 넘어간다. 한글 조합이 끝날 때까지 값을 올리지 않는 일은 **사용처가** 이 이벤트로 한다.

**여러 줄**
- \`multiline\`을 주면 \`textarea\`가 된다. \`rows\`로 줄 수를 정한다(기본 6). 사용자가 세로로 리사이즈할 수 있다.
- 글자 수 세기는 사용처가 \`hint\`에 적는다.

**아이폰 자동 확대 (사용처 페이지가 막는다)**
- 아이폰 사파리는 입력 텍스트가 16px보다 작으면 포커스하는 순간 화면을 확대한다. 입력 텍스트를 16px로 올리지 않고, 사용처 페이지의 viewport 메타에 \`maximum-scale=1\`을 넣는다.

\`\`\`html
<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1">
\`\`\`

- 아이폰에서는 자동 확대만 막히고 핀치 줌은 그대로 된다. 안드로이드 크롬에서는 핀치 줌까지 막힌다.
- **이 메타가 없는 페이지에서 이 부품을 쓰면 아이폰에서 화면이 확대된다.** 부품을 쓰는 페이지를 새로 만들면 먼저 확인한다.
        `,
      },
    },
  },
  argTypes: {
    label: { control: 'text' },
    placeholder: { control: 'text' },
    hint: { control: 'text' },
    required: { control: 'boolean' },
    invalid: { control: 'boolean' },
    error: { control: 'text' },
    disabled: { control: 'boolean' },
    type: { control: 'radio', options: ['text', 'password', 'email', 'number'] },
  },
  decorators: [
    (Story) => <div style={{ maxWidth: 320 }}><Story /></div>,
  ],
};

function Controlled(args) {
  const [value, setValue] = useState(args.value ?? '');
  return <TextField {...args} value={value} onChange={(e) => setValue(e.target.value)} />;
}

export const Default = {
  render: Controlled,
  args: { id: 'sb-default', label: '테마명', placeholder: '나만의 테마' },
};

export const Required = {
  name: '필수 입력',
  render: Controlled,
  args: { id: 'sb-required', label: '제작자', required: true, placeholder: '기니' },
};

export const WithHint = {
  name: '힌트 포함',
  render: Controlled,
  args: {
    id: 'sb-hint',
    label: '테마 고유 아이디',
    required: true,
    value: 'theme-a1b2c3',
    hint: '고유 아이디는 자동으로 생성되며, 변경할 수 있어요.',
  },
};

export const NoLabel = {
  name: '레이블 없음',
  render: Controlled,
  args: { id: 'sb-nolabel', placeholder: '검색어를 입력해요' },
};

function FormDemo() {
  const [name, setName] = useState('');
  const [author, setAuthor] = useState('');
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-5)' }}>
      <TextField id="ex-name" label="테마명" required placeholder="나만의 테마"
        value={name} onChange={(e) => setName(e.target.value)} />
      <TextField id="ex-author" label="제작자" required placeholder="기니"
        value={author} onChange={(e) => setAuthor(e.target.value)} />
    </div>
  );
}

export const FormExample = {
  name: '폼 조합 예시 — 테마 내보내기',
  parameters: { controls: { disable: true } },
  render: () => <FormDemo />,
};

export const Invalid = {
  name: '잘못 입력',
  render: Controlled,
  args: { id: 'sb-invalid', label: '테마명', required: true, invalid: true, placeholder: '테마 이름을 입력해요' },
};

export const WithError = {
  name: '에러 문구',
  render: Controlled,
  args: { id: 'sb-error', label: '제작자', required: true, value: '기니', error: '입력할 수 없는 기호예요.',
    hint: '기니님의 테마를 활용했어요.' },
};

export const Disabled = {
  name: '잠김',
  render: Controlled,
  args: { id: 'sb-disabled', label: '보관할 테마 이름', value: '저장하는 중', disabled: true },
};

export const Multiline = {
  name: '여러 줄',
  args: { id: 'tf-multi', label: '의견 작성', required: true, multiline: true, rows: 8,
    placeholder: '의견을 자유롭게 작성해주세요', hint: '0 / 1000' },
};

export const WithAction = {
  name: '필드 안 버튼',
  render: () => (
    <div style={{ width: 343 }}>
      <TextField id="tf_action" placeholder="표정을 직접 써요" aria-label="표정 직접 쓰기"
        action={{ icon: 'ArrowUp', 'aria-label': '넣기', onClick: () => {} }} />
    </div>
  ),
};
