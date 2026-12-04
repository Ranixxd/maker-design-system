import AdSlot from './AdSlot';

export default {
  title: 'Components/AdSlot',
  component: AdSlot,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
외부 광고를 iframe으로 받아 표시하는 슬롯. 높이를 먼저 잡고, 그 위에 표시 문구를 둔다.

**규칙**
- \`height\`는 광고가 오기 전부터 잡는다. 광고가 늦게 오거나 안 와도 주변 레이아웃이 밀리지 않는다. 광고 크기와 같은 값을 준다.
- 너비는 부모 컨테이너를 가득 채운다. 위아래 간격은 사용처가 정한다. 부품은 바깥 여백(margin)을 갖지 않는다.
- 첫 화면 상단처럼 바로 보이는 위치에만 \`eager\`를 준다. 나머지는 뷰포트 가까이 와야 불러온다.
- \`label\`은 광고임을 알리는 문구다. 광고마다 붙이고, 광고 바로 위에 둔다.
- \`title\`은 스크린 리더가 읽는 이름이다. 기본은 "광고".
- 광고 내부는 외부 콘텐츠라 토큰을 강제하지 않는다. 주변(배경, 표시 문구)만 MDS다.
        `,
      },
    },
  },
  argTypes: {
    src: { control: 'text' },
    height: { control: 'number' },
    label: { control: 'text' },
    eager: { control: 'boolean' },
  },
  decorators: [(Story) => <div style={{ maxWidth: 360 }}><Story /></div>],
};

const 예시 = 'data:text/html,' + encodeURIComponent(
  '<body style="margin:0;display:flex;align-items:center;justify-content:center;height:100vh;font:14px sans-serif;background:#eef">광고 자리</body>'
);

export const Default = {
  name: '기본',
  args: { src: 예시, height: 100, label: '이 자리에 광고 표시 문구가 들어가요.', eager: true },
};

export const Empty = {
  name: '광고가 오기 전',
  args: { height: 100, label: '이 자리에 광고 표시 문구가 들어가요.' },
};
