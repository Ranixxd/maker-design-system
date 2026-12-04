import { useState } from 'react';
import UploadField from './UploadField';

const SAMPLE = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><circle cx="32" cy="26" r="14" fill="%23999"/><rect x="12" y="42" width="40" height="14" rx="7" fill="%23bbb"/></svg>'
);

export default {
  title: 'Components/UploadField',
  component: UploadField,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
사진 한 장을 올리는 **폼 필드**. 누르면 파일 선택이 열리고, 선택한 사진이 필드 안에 표시된다
(쉽게 시작하기의 기본 이미지·반응한 이미지).

**무엇과 가르나**
- **옵션 카드(ListItem box)와 다르다.** 카드는 "무엇을 할지 고르는 것"이고, 이 필드는 "값을 넣는 것"이다

**선택한 이미지**는 잘리지 않게 전체가 보이고, 투명한 부분은 투명하다는 것이 보인다.

**예시 이미지(\`sample\`)**: 아직 선택하지 않았을 때 어떤 이미지가 들어갈 필드인지 연하게 깔아 둔다. 레이블만으로는 차이가 와닿지 않는 필드("평소"와 "반응한")에 준다. 사진을 선택하면 예시 이미지는 사라진다.

파일 선택 다이얼로그는 이 부품이 열지 않는다. \`onClick\`에서 사용처가 연다(앱마다 받는 형식이 다르다).

\`value\`·\`sample\`은 이미지 URL(dataURL 등)이다.
        `,
      },
    },
  },
  argTypes: { label: { control: 'text' }, description: { control: 'text' } },
};

export const Empty = {
  name: '선택 전',
  args: { label: '기본 이미지', description: '탭이 안 눌렸을 때', sample: SAMPLE },
  decorators: [(Story) => <div style={{ width: 180 }}><Story /></div>],
};

export const Picked = {
  name: '선택 후',
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ width: 180 }}>
      <UploadField label="기본 이미지" description="탭이 안 눌렸을 때" value={SAMPLE} />
    </div>
  ),
};

export const Pair = {
  name: '필드 두 개 나란히',
  parameters: { controls: { disable: true } },
  render: () => {
    const [a, setA] = useState(null);
    return (
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--spacing-3)', maxWidth: 360 }}>
        <UploadField label="기본 이미지" description="탭이 안 눌렸을 때" sample={SAMPLE} value={a} onClick={() => setA(SAMPLE)} />
        <UploadField label="반응한 이미지" description="탭이 눌렸을 때" sample={SAMPLE} />
      </div>
    );
  },
};
