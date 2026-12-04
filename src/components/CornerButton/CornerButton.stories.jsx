import CornerButton from './CornerButton';
import SelectTile from '../SelectTile/SelectTile';

export default {
  title: 'Components/CornerButton',
  component: CornerButton,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
모서리 버튼. 타일·칩의 **오른쪽 위 모서리에 걸쳐 배치하는 작은 원형 버튼**이다. 그 타일을 지우거나(×) 고치거나(연필) 뒤집는(⇅) 일만 한다.

**규칙**
- 아이콘은 셋. 지우기 \`X\`, 편집 \`Pencil\`, 뒤집기 \`ArrowUpDown\`(배경 만들기의 그라디언트 반전)
- hover하거나 눌러도 모양이 바뀌지 않는다
- **선택된 타일에만 표시한다**(다양한 크기 타일, 그라디언트 타일). 늘 표시되는 지우기(업로드한 이미지·색 칩)는 예외로 늘 표시한다
- **칩(Chip)에는 쓰지 않는다.** 칩은 \`Chip\` \`onRemove\`로 칩 안에 ×를 둔다. 모서리에 걸치면 옆 칩과 붙어 잘못 누르기 쉽다
- 부모 컨테이너(타일)는 \`position: relative\`. 가로 스크롤 목록 안이면 목록이 위아래로 8을 비워 버튼이 잘리지 않게 한다
- \`label\`(스크린 리더 레이블)은 무엇을 하는지까지 적는다. "지우기"가 아니라 "레이어 2 지우기"
- 타일 안이 아니라 타일 **옆에** 둔다. 버튼 안에 버튼을 둘 수 없어 타일과 이 버튼을 한 래퍼에 나란히 담는다
- 나머지 prop(\`onClick\` 등)은 \`<button>\`에 전달된다
        `,
      },
    },
  },
  argTypes: { icon: { control: 'radio', options: ['X', 'Pencil', 'ArrowUpDown'] } },
};

const wrap = { position: 'relative', display: 'inline-flex' };

export const OnTile = {
  name: '타일 위',
  render: () => (
    <div style={{ display: 'flex', gap: 'var(--spacing-4)', padding: 'var(--spacing-3)' }}>
      <span style={wrap}>
        <SelectTile label="하늘" selected fill="#dcefff" />
        <CornerButton label="하늘 빼기" />
      </span>
      <span style={wrap}>
        <SelectTile label="다양한 크기" selected fill="#ebe3ff" />
        <CornerButton icon="Pencil" label="다양한 크기 편집" />
      </span>
      <span style={wrap}>
        <SelectTile label="그라디언트 원형" selected fill="#ffe3ef" />
        <CornerButton icon="ArrowUpDown" label="배경 반전" />
      </span>
    </div>
  ),
};
