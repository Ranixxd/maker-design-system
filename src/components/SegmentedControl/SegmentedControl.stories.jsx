import { useState } from 'react';
import SegmentedControl from './SegmentedControl';

export default {
  title: 'Components/SegmentedControl',
  component: SegmentedControl,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
같은 영역에 표시할 내용을 바꾸는 탭 그룹(내 테마의 보관한 테마·최근 내보낸 테마, 말풍선 만들기의 늘어나는 곳·글자 자리).

**Chip과 가르기**
- 항목 2~3개가 한 행을 꽉 채워 나눠 갖는다 → **SegmentedControl**
- 항목이 늘어날 수 있고, 넘치면 가로 스크롤한다 → **Chip**

**항목 수보다 먼저 볼 것: 무엇을 바꾸나**
- 같은 영역에서 **다른 화면·모드**로 바꾼다(만들기|자랑, 갤럭시|아이폰) → **SegmentedControl**
- 같은 종류의 글을 **분류(카테고리)로 걸러** 본다 → 항목이 둘뿐이어도 **Chip**(업데이트 소식의 기능·약관)

**크기**: 기본은 \`md\`. 작은 제목 바로 옆에 붙는 전환은 \`size="sm"\`을 쓴다.

**너비**: 기본 \`fixed\`는 받은 너비를 항목들이 똑같이 나눠 갖는다(카톡테마 메이커).
\`width="auto"\`는 항목마다 텍스트 너비만큼만 차지한다(배경화면 메이커).

\`items\`는 \`[{ value, label, id? }]\`이고, 선택된 값은 사용처가 들고 \`value\`·\`onChange\`로 주고받는다.
\`label\`은 \`role="tablist"\`의 이름이다. 스크린 리더가 읽으므로 꼭 준다.
        `,
      },
    },
  },
  argTypes: { items: { control: false }, value: { control: false } },
};

const Demo = ({ items, label, size, width }) => {
  const [v, setV] = useState(items[0].value);
  return <SegmentedControl items={items} value={v} onChange={setV} label={label} size={size} width={width} />;
};

export const Two = {
  name: '항목 2개',
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ maxWidth: 360 }}>
      <Demo label="내 테마 탭" items={[{ value: 'cloud', label: '보관한 테마' }, { value: 'local', label: '최근 내보낸 테마' }]} />
    </div>
  ),
};

export const Three = {
  name: '항목 3개',
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ maxWidth: 360 }}>
      <Demo label="보기" items={[{ value: 'a', label: '친구탭' }, { value: 'b', label: '채팅방' }, { value: 'c', label: '잠금화면' }]} />
    </div>
  ),
};

export const Auto = {
  name: '텍스트 너비만큼 (width="auto")',
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ maxWidth: 360, display: 'flex', justifyContent: 'center' }}>
      <Demo width="auto" label="화면 전환" items={[{ value: 'make', label: '만들기' }, { value: 'showcase', label: '자랑' }]} />
    </div>
  ),
};

export const Small = {
  name: '작은 크기 (sm)',
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      <span className="text-label-sm">배경</span>
      <Demo size="sm" width="auto" label="배경 종류" items={[{ value: 'color', label: '색상' }, { value: 'image', label: '이미지' }]} />
    </div>
  ),
};
