import { useState } from 'react';
import SearchField from './SearchField';

export default {
  title: 'Components/SearchField',
  component: SearchField,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
검색어를 입력하는 필드. **목록을 필터링하는 곳**에 배치한다(이모지 찾기, 테마 이름 찾기).

**TextField와 가르기**
- 입력한 값을 저장하는 폼 필드(테마명·아이디) → **TextField**. 레이블·필수 표시·힌트가 붙는다
- 목록 위에 배치해 결과를 필터링하는 도구 → **SearchField**. 레이블이 없고 돋보기 아이콘과 지우기 버튼이 붙는다

**한글 조합**: 조합 중에도 글자마다 \`onChange\`가 온다. **사용처에서 디바운스한 뒤에 검색한다**(예: 180ms).

\`onClear\`를 주면 값이 있을 때 지우기 버튼이 표시된다. 사파리 기본 [x]는 숨긴다.

- \`onChange\`는 이벤트가 아니라 입력값(문자열)을 받는다
- 지우기 버튼의 스크린 리더 이름은 \`clearLabel\`(기본 '지우기')로 바꾼다
- \`value\`를 넘기지 않고 \`ref\`로 값을 읽는 비제어로도 쓸 수 있다. 이때 \`onClear\`를 주면 지우기 버튼이 값과 상관없이 표시되므로, 보일지는 사용처가 \`onClear\`를 넘기고 빼서 정한다
        `,
      },
    },
  },
  argTypes: { placeholder: { control: 'text' } },
};

const Demo = (args) => {
  const [v, setV] = useState('');
  return (
    <div style={{ maxWidth: 360 }}>
      <SearchField {...args} value={v} onChange={setV} onClear={() => setV('')} />
    </div>
  );
};

export const Default = { name: '기본', render: Demo, args: { placeholder: '강아지, 하트, 케이크', 'aria-label': '이모지 검색' } };

export const Filled = {
  name: '입력 후(지우기)',
  parameters: { controls: { disable: true } },
  render: () => {
    const [v, setV] = useState('하트');
    return (
      <div style={{ maxWidth: 360 }}>
        <SearchField value={v} onChange={setV} onClear={() => setV('')} aria-label="이모지 검색" />
      </div>
    );
  },
};
