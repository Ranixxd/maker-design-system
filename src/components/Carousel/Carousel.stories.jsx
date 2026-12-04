import Carousel from './Carousel';

export default {
  title: 'Components/Carousel',
  component: Carousel,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
**가로 스크롤 목록**. 모바일은 스와이프하고, 넓은 화면(마우스)에서는 넘칠 때 양 끝에 화살표 버튼(EditFab)이 표시된다.

- 넘친 쪽에만 버튼이 표시된다. 맨 앞이면 왼쪽, 맨 끝이면 오른쪽 버튼이 없다
- **끝을 흐리게 지우지 않는다.** 더 있다는 것은 끝 항목이 잘려 걸친 모양으로 보인다
- 누르면 보이는 너비의 80%만큼 넘긴다. 한 항목 남짓 겹쳐 보여 어디까지 봤는지 이어진다
- 터치 기기(\`hover: none\` 또는 \`pointer: coarse\`)에서는 버튼을 표시하지 않는다

| prop | 쓰는 법 |
|---|---|
| \`className\` | 스크롤 컨테이너의 모양(항목 간격·스냅·여백·스크롤바 숨김). 사용처가 정한다 |
| \`rootClassName\` | 버튼 위치의 기준이 되는 바깥 컨테이너. 목록이 flex 안에서 늘어나야 하면 여기에 준다 |
| \`prevLabel\` / \`nextLabel\` | 버튼 이름(스크린 리더, PC 툴팁) |

**사용처가 지킬 것**
- 스크롤 컨테이너(\`className\`)에 \`overflow-x: auto\`를 둔다. 이 컴포넌트는 스크롤 방식을 바꾸지 않는다
- 버튼이 목록 양 끝에서 8px 바깥으로 걸쳐 표시된다. 목록 바깥 8px이 잘리지 않게 둔다
        `,
      },
    },
  },
};

const 칸 = Array.from({ length: 14 }, (_, i) => (
  <div key={i} style={{ flex: '0 0 72px', height: 72, borderRadius: 'var(--radius-lg)', background: 'var(--color-bg-tertiary)' }} />
));

export const Default = {
  name: '기본',
  render: () => (
    <div style={{ inlineSize: 352, padding: 16 }}>
      <Carousel style={{ display: 'flex', gap: 8, overflowX: 'auto', scrollbarWidth: 'none' }}>{칸}</Carousel>
    </div>
  ),
};
