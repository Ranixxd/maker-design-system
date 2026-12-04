import CreateCard from './CreateCard';

export default {
  title: 'Components/CreateCard',
  component: CreateCard,
  parameters: {
    docs: {
      description: {
        component: `새로 만들기 카드(덕꾸 앱 테꾸·배꾸 홈).

- 너비는 부모 컨테이너를 꽉 채운다
- 홈 맨 위에 하나만 둔다`,
      },
    },
  },
};

export const Default = {
  args: { label: '새 테마' },
  render: (args) => <div style={{ width: 340 }}><CreateCard {...args} /></div>,
};
