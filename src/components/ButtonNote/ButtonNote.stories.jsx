import Button from '../Button';
import BottomCta from '../BottomCta';
import ButtonNote from './ButtonNote';

export default {
  title: 'Components/ButtonNote',
  component: ButtonNote,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
버튼 아래 안내 줄. 버튼 하나와 그 아래 안내 한 줄을 한 덩어리로 묶는다.

| prop | 쓰는 법 |
|---|---|
| \`children\` | \`Button\` 하나 |
| \`note\` | 안내 한 줄 |
| \`className\` | 덩어리 너비를 사용처가 정할 때만 |

**규칙**
- 그 버튼을 누르기 전에 알아야 할 제한(하루 한 개만 등)만 쓴다
- 하단 고정 영역(\`BottomCta\`)과 시트·팝업 하단에 같은 모양으로 둔다. 사용처는 그 자리에 \`Button\` 대신 이 부품을 넣는다
- 버튼 너비는 감싸기 전과 같다. 인라인 문맥에서는 내용 너비, flex 아이템이면 그 자리를 채운다
- 안내는 버튼 너비를 넓히지 않고 그 안에서 줄바꿈된다. 내용 너비 버튼 아래에서는 짧은 안내도 여러 줄이 된다
- 버튼과 안내 사이 간격을 덮어쓰지 않는다. 안내 아래 여백은 부모 컨테이너가 둔다
        `,
      },
    },
  },
  args: { note: '하루에 한 개만 올릴 수 있어요.' },
  render: (args) => (
    <div style={{ display: 'flex', flexDirection: 'column', width: 375, boxSizing: 'border-box', padding: 'var(--spacing-5)' }}>
      <ButtonNote {...args}>
        <Button variant="primary">올리기</Button>
      </ButtonNote>
    </div>
  ),
};

export const Default = {
  name: '짧은 안내(넓은 버튼)',
};

export const LongNote = {
  name: '두 줄로 넘치는 긴 안내',
  args: { note: '하루에 한 개만 올릴 수 있고, 올린 템플릿은 내 템플릿 목록에서 언제든 지울 수 있어요.' },
};

export const Narrow = {
  name: '내용 너비 버튼',
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 'var(--spacing-6)', padding: 'var(--spacing-5)' }}>
      <ButtonNote note="하루에 한 개만 올릴 수 있어요.">
        <Button variant="primary">이 템플릿으로 테마 올리기</Button>
      </ButtonNote>
      <ButtonNote note="하루에 한 개만 올릴 수 있어요.">
        <Button variant="primary" size="sm">올리기</Button>
      </ButtonNote>
    </div>
  ),
};

export const InBottomCta = {
  name: 'BottomCta 안',
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ height: 200, position: 'relative', overflow: 'auto' }}>
      <div style={{ height: 240 }} />
      <BottomCta position="sticky">
        <ButtonNote note="하루에 한 개만 올릴 수 있어요.">
          <Button variant="primary">올리기</Button>
        </ButtonNote>
      </BottomCta>
    </div>
  ),
};
