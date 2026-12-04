import { useState } from 'react';
import Checkbox from './Checkbox';

export default {
  title: 'Components/Checkbox',
  component: Checkbox,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
체크하고 해제하는 입력. 라디오(Radio)와 짝이다.

**선택 기준**
- 여럿 중 **하나**만 선택한다 → Radio
- 각각 **체크하고 해제한다**, 또는 동의 체크박스 하나처럼 단독으로 쓴다 → Checkbox
- 화면을 바로 바꾸는 켜기/끄기(미리보기 다크 모드 같은) → Switch

**사용 규칙**
- \`onChange\`는 이벤트가 아니라 **바뀐 값(true/false)** 을 받는다. (\`onChange={setAgreed}\`)
- 그룹(Group) 컴포넌트가 없다. 체크박스는 서로 상태를 공유하지 않으므로 필요한 만큼 나란히 둔다.
- 체크 박스와 라벨은 세로 가운데로 정렬한다(기본값). 라벨이 두 줄 이상으로 줄바꿈되면 \`align="start"\`로 첫 줄에 맞춘다. baseline으로 맞추지 않는다.
        `,
      },
    },
  },
};

function AgreeDemo() {
  const [on, setOn] = useState(false);
  return <Checkbox checked={on} onChange={setOn}>올린 테마는 누구나 가져가서 활용할 수 있어요.</Checkbox>;
}

export const 기본 = { render: () => <AgreeDemo /> };

export const 긴라벨 = {
  name: '줄바꿈되는 라벨',
  render: () => {
    const [on, setOn] = useState(true);
    return (
      <div style={{ maxWidth: 240 }}>
        <Checkbox align="start" checked={on} onChange={setOn}>
          올린 테마는 누구나 가져가서 활용할 수 있어요. 가져간 사람이 다시 올리면 내 닉네임이 출처로 보여요.
        </Checkbox>
      </div>
    );
  },
};

export const 못누름 = {
  name: '비활성 상태 (disabled)',
  render: () => <Checkbox checked disabled>이미 동의했어요</Checkbox>,
};
