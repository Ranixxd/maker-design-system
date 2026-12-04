import { useState } from 'react';
import Switch from './Switch';

export default {
  title: 'Components/Switch',
  component: Switch,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
켜고 끄는 스위치.

**선택 기준**
- 누르는 순간 **화면이 바로 바뀌는** 켜기/끄기 → Switch
- 저장·제출 전에 고르는 값, 동의 항목 하나 → Checkbox
- 여럿 중 하나 → Radio, 칩이면 ChipGroup

**사용 규칙**
- \`onChange\`는 이벤트가 아니라 **바뀐 값(true/false)** 을 받는다. (\`onChange={setOn}\`)
- 텍스트 레이블 없이 단독으로 배치할 때는 \`label\`로 스크린 리더가 읽는 이름을 꼭 준다. 레이블을 보이려면 children으로 준다.
- 행 끝에 배치할 때(칩 목록 옆 등) 스위치는 줄어들지 않는다. 옆 요소가 남은 너비만 쓰게 부모 컨테이너가 \`min-width: 0\`을 준다.
        `,
      },
    },
  },
};

export const 기본 = {
  render: () => {
    const [on, setOn] = useState(true);
    return <Switch checked={on} onChange={setOn} label="사람 보이기" />;
  },
};

export const 라벨 = {
  name: '레이블과 함께',
  render: () => {
    const [on, setOn] = useState(false);
    return <Switch checked={on} onChange={setOn}>사람 보이기</Switch>;
  },
};

export const 못누름 = {
  name: '못 누르는 상태',
  render: () => <Switch checked disabled label="사람 보이기" />,
};
