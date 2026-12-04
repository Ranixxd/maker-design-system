import Spinner from './Spinner';

export default {
  title: 'Components/Spinner',
  component: Spinner,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
로딩 중인 영역에 배치하는 회전 인디케이터. 텍스트는 표시하지 않는다.

**크기**
- \`sm\`: 텍스트 줄 안의 값 영역
- \`md\`: 타일·셀이나 캔버스의 가운데

**어디에 쓰나**
- 값 하나, 타일·셀 하나만 기다릴 때 그 영역에 배치한다. 나머지 화면은 계속 쓸 수 있다
- 캔버스나 화면 전체를 덮어야 하면 \`LoadingScrim\`을 쓴다
- 버튼을 누른 뒤 기다리면 \`Button\`·\`IconButton\`의 \`loading\`을 쓴다

**규칙**
- 로딩 중이라는 맥락이 주변에 없으면 \`label\`을 준다. 스크린 리더만 읽는다
- 값으로 바뀌는 영역은 행 높이가 흔들리지 않게 사용처가 높이를 잡는다
        `,
      },
    },
  },
  argTypes: {
    size: { control: 'radio', options: ['sm', 'md'] },
    label: { control: 'text' },
  },
};

export const Default = {
  name: '기본',
  args: { size: 'md', label: '불러오는 중' },
};

export const Small = {
  name: '작게 (값 영역)',
  render: () => (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: 280 }}>
      <span className="text-label-md">용량</span>
      <Spinner size="sm" label="재는 중" />
    </div>
  ),
};
