import { Sun, Zap } from 'lucide-react';
import EditFab from './EditFab';

export default {
  title: 'Components/EditFab',
  component: EditFab,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
편집 캔버스나 페이지 위에 떠 있는 둥근 버튼(플로팅 액션 버튼). 아래 콘텐츠를 덜 가리면서 이동이나 기능을 맡는다.

**사용처**
- 편집 캔버스 위의 부가 기능: 초기화, 배경 지우기, 기기에 저장처럼 편집을 돕지만 없어도 편집은 끝나는 것
  - 메인 기능은 여기 두지 않는다. 캔버스에 무엇을 넣고 고치는 도구는 \`EditFrame\`의 하단 고정 영역(\`footer\`)에 둔다
- 페이지 위: 아래 콘텐츠를 덜 가리면서 네비게이션이나 기능을 맡는다(글 상세·적용 완료 화면 왼쪽 위의 [뒤로 가기])
  - 위치는 사용처가 정한다

**레이블**
- 기본은 아이콘만 표시된다. \`label\`은 꼭 준다. 스크린 리더 이름과 PC hover 툴팁이 된다
- \`showLabel\`이면 아이콘 옆에 \`label\`을 텍스트로 표시한다. 미리보기 위에 늘 떠 있어 아이콘만으로 무슨 일인지 알기 어려운 버튼에 쓴다. 캔버스 위 부가 기능(초기화, 배경 지우기)에는 쓰지 않는다. 레이블은 짧게(두세 단어)
- \`icon\` 없이 \`showLabel\`이면 텍스트만 표시된다. 캔버스에 아이콘을 둘 공간이 모자랄 때 쓴다(말풍선 만들기 캔버스의 [자동 정하기])

**규칙**
- 토글 버튼이 아니다. 누르면 한 번 일어나고 끝난다. 활성 상태가 필요하면(크기 가이드처럼) 하단 툴바의 \`ToolButton\` \`active\`를 쓴다
- 위치는 버튼이 정하지 않는다. 편집 캔버스에서는 \`EditFrame\`의 \`fabStart\`·\`fabEnd\`에 하나씩, 최대 두 개다. 페이지 위에서는 사용처가 정한다
- 지금 할 수 없으면 \`disabled\`로 둔다(배경을 지우는 중처럼)
- 누른 일이 끝나길 기다리는 동안은 \`loading\`. 눌리지 않고 아이콘·레이블 위치에서 스피너가 돈다
        `,
      },
    },
  },
  argTypes: {
    icon: { description: 'Icon에 등록된 아이콘 이름.' },
    iconNode: { description: 'Icon에 등록되지 않은 아이콘을 직접 넣을 때 쓴다.' },
    label: { control: 'text' },
    showLabel: { control: 'boolean' },
    disabled: { control: 'boolean' },
    loading: { control: 'boolean' },
  },
  decorators: [(Story) => (
    <div style={{ padding: 'var(--spacing-6)', background: 'var(--color-bg-secondary)', display: 'inline-flex', gap: 'var(--spacing-4)' }}>
      <Story />
    </div>
  )],
};

export const Default = { name: '기본', args: { icon: 'RotateCcw', label: '초기화' } };

export const Uses = {
  name: '사용 예',
  parameters: { controls: { disable: true } },
  render: () => (
    <>
      <EditFab icon="RotateCcw" label="초기화" />
      <EditFab icon="Eraser" label="배경 지우기" />
      <EditFab icon="Download" label="기기에 저장" />
    </>
  ),
};

export const Labeled = {
  name: '레이블 표시 (showLabel)',
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 'var(--spacing-2)' }}>
      <EditFab iconNode={<Zap aria-hidden="true" />} label="쉽게시작" showLabel />
      <EditFab iconNode={<Sun aria-hidden="true" />} label="테마모드" showLabel />
      <EditFab label="자동 정하기" showLabel />
    </div>
  ),
};

export const Loading = {
  name: '로딩 (loading)',
  parameters: { controls: { disable: true } },
  render: () => (
    <>
      <EditFab icon="Eraser" label="배경 지우기" loading />
      <EditFab label="자동 정하기" showLabel loading />
    </>
  ),
};

export const Disabled = { name: '비활성 (disabled)', args: { icon: 'Eraser', label: '배경 지우기', disabled: true } };
