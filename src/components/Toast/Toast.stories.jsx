import { ToastProvider, useToast } from './Toast';
import Button from '../Button/Button';

export default {
  title: 'Components/Toast',
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <ToastProvider>
        <Story />
      </ToastProvider>
    ),
  ],
  parameters: {
    docs: {
      description: {
        component: `
짧은 피드백 메시지를 화면 위쪽 가운데에 잠깐 띄운다.

**사용 규칙**
- \`ToastProvider\`가 앱 최상단에 있어야 한다. \`useToast()\`로 \`show(message, options?)\`를 얻어 부른다.
- 기본 노출 시간은 2100ms다. \`show(message, 3000)\` 또는 \`show(message, { duration: 3000 })\`로 바꾼다.
- 여러 개가 연달아 뜨면 같은 위치에 겹쳐 쌓인다. 새 것이 맨 앞에 표시되고, 보이는 것은 3개까지다.
- 모달·시트·Drawer보다 위에 뜬다(\`--z-toast\`). 사용처에서 z-index를 다시 정하지 않는다.
- 긴 텍스트는 줄바꿈된다. 메시지 안의 \`\\n\`도 그대로 줄바꿈이 된다.
- \`arrow\`는 다음에 할 일이 화면 아래쪽에 있을 때만 붙인다. 장식으로 쓰지 않는다.
- \`prefers-reduced-motion\` 환경에서는 페이드만 한다.
        `,
      },
    },
  },
};

const Demo = ({ message = '저장됐어요', ...options }) => {
  const show = useToast();
  return (
    <Button onClick={() => show(message, options)}>
      토스트 띄우기
    </Button>
  );
};

export const Default = {
  name: '기본',
  render: () => <Demo message="저장됐어요" />,
};

export const LongMessage = {
  name: '긴 메시지',
  render: () => <Demo message="보관한 테마는 더보기 > 내 테마에서 확인할 수 있어요." />,
};

export const MultiLine = {
  name: '줄바꿈',
  parameters: {
    docs: { description: { story: '메시지 안의 `\\n`이 그대로 줄바꿈이 된다. 문장을 끊어 읽히고 싶을 때만 쓴다.' } },
  },
  render: () => <Demo message={'테마를 가져오지 못했어요.\n다시 시도해주세요.'} />,
};

export const WithArrow = {
  name: '화살표',
  parameters: {
    docs: { description: { story: '다음에 할 일이 화면 아래쪽에 있을 때만 붙인다. 장식이 아니다.' } },
  },
  render: () => <Demo message="늘어나는 곳과 글자 자리를 정해주세요." arrow />,
};

export const Multiple = {
  name: '여러 개 연속',
  parameters: {
    controls: { disable: true },
    docs: { description: { story: '빠르게 여러 번 눌러 본다. 새 것이 앞에 표시되고 먼저 뜬 것이 뒤로 물러난다.' } },
  },
  render: () => {
    const MultiDemo = () => {
      const show = useToast();
      return (
        <div style={{ display: 'flex', gap: 'var(--spacing-2)' }}>
          <Button onClick={() => show('첫 번째')}>첫 번째</Button>
          <Button variant="secondary" onClick={() => show('두 번째')}>두 번째</Button>
          <Button variant="neutral" onClick={() => show('세 번째')}>세 번째</Button>
        </div>
      );
    };
    return <MultiDemo />;
  },
};
