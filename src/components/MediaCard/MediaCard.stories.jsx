import MediaCard from './MediaCard';
import StatLine from '../StatLine/StatLine';

export default {
  title: 'Components/MediaCard',
  component: MediaCard,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
이미지 한 장이 중심인 목록 카드. 배경화면 목록, 공식·유저 템플릿 목록이 함께 쓴다.

| prop | 쓰는 법 |
|---|---|
| \`ratio\` | 이미지 비율. 배경화면 \`2 / 3\`, 테마 목록 \`4 / 5\`. 사용처가 정한다 |
| \`titleClass\` | 제목 타이포 클래스. 기본 \`text-heading-xs\`이고 사용처가 정한다 |
| \`lines\` | 제목을 몇 줄까지 보일지. \`1\`이면 한 줄 말줄임 |
| \`badge\` | 이미지 왼쪽 위에 겹쳐 표시하는 배지(오늘 올라왔어요 점 등) |
| \`square\` | 이미지 프레임의 모서리를 둥글리지 않는다. 배경화면 자랑처럼 이미지를 인쇄물·포스터로 보이는 목록에 쓴다. \`boxed\`와 함께 쓰지 않는다 |
| \`strip\` | 이미지 프레임 하단에 붙는 바. 이미지 아래쪽을 덮는다 |
| \`meta\` | 제목 아래 메타 영역(좋아요·이어 만든 수, 작성자 등). 좋아요·이어 만든 수는 \`text-label-sm\` 안에 \`StatLine\`을 넣는다 |
| \`href\` | 카드가 가리키는 페이지 주소. **꼭 준다.** 카드는 늘 링크(a)다 |
| \`onOpen\` | 그냥 누를 때 페이지를 새로 열지 않고 같은 화면에서 연다(목록 위 상세 등). 새 탭 열기(Ctrl·⌘·Shift·Alt, 가운데 버튼)와 길게 눌러 주소 복사는 링크대로 간다. 없으면 주소로 간다 |
| \`boxed\` | 이미지와 텍스트를 한 상자로 묶는다. 좌우 여백이 좁은 그리드에서 텍스트와 섹션 제목이 어긋나 보이지 않게 할 때 쓴다 |
| \`tint\` | 상자의 배경·테두리 색(CSS 색). 사용처가 이미지에서 뽑아 준다. **그 위에 본문 텍스트가 표시되므로 읽히는 밝기로 준다.** 안 주면 회색 상자다 |
| \`size\` | 상자 카드의 크기(\`md\`·\`sm\`). 제목은 늘 한 줄 말줄임이고 \`titleClass\`·\`lines\`는 적용되지 않는다 |
| \`imgProps\` | 이미지(img)에 그대로 붙는 속성. 이미지에서 색을 읽으려면 \`crossOrigin\`·\`onLoad\`를 준다 |

**상자 카드의 크기**
크기는 텍스트 크기만 정하고 너비는 정하지 않는다. 카드는 놓인 셀을 채우고, 셀 너비는 사용처가 정한다.
- \`md\` — 그리드 한 셀. 같은 화면에 가로 스크롤 목록과 그리드가 함께 표시되면 가로 스크롤 목록의 항목 너비를 그리드 한 셀에 맞춘다.
- \`sm\` — 좁은 가로 스크롤 목록(104~112px).

**버튼 카드는 없다.** 제 주소가 없는 것을 카드로 늘어놓을 일이 생기면, 버튼으로 되살리기 전에 주소를 줄 수 있는지부터 본다. 클릭을 가로채야 하면 \`onClickCapture\` 대신 \`onOpen\`을 쓴다.

**부모 컨테이너가 지킬 것**
그리드는 사용처가 만든다. \`grid-template-columns: repeat(auto-fill, minmax(160px, 1fr))\`에
\`align-items: start\`를 준다. 빼면 한 행뿐일 때 카드가 남은 높이까지 늘어난다.
        `,
      },
    },
  },
  argTypes: {
    ratio: { control: 'text' },
    lines: { control: { type: 'number', min: 1, max: 3 } },
  },
};

const 그림 = 'https://placehold.co/400x500/f5f5f5/999?text=theme';

export const Default = {
  name: '기본',
  args: { src: 그림, title: '곰인형이 되.', ratio: '4 / 5', lines: 2, href: '#' },
  decorators: [(Story) => <div style={{ width: 180 }}><Story /></div>],
};

export const WithMeta = {
  name: '지표가 붙은 것',
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ width: 180 }}>
      <MediaCard
        src={그림}
        href="#"
        title="여기가 헤네시스인지 카톡인지"
        ratio="4 / 5"
        meta={<span className="text-label-sm"><StatLine likes={12} takes={34} /></span>}
      />
    </div>
  ),
};

export const Boxed = {
  name: '상자',
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
      alignItems: 'start', columnGap: 'var(--card-gap)', width: 343 }}>
      <MediaCard src={그림} href="#" title="먼작귀 랏코 & 치이카와 테마" ratio="4 / 5"
        boxed tint="rgb(227 255 193)"
        meta={<span className="text-label-sm"><StatLine likes={1} takes={1} /></span>} />
      <MediaCard src={그림} href="#" title="색을 아직 못 뽑은 카드" ratio="4 / 5"
        boxed
        meta={<span className="text-label-sm"><StatLine likes={3} takes={8} /></span>} />
    </div>
  ),
};

export const BoxedSmall = {
  name: '상자 sm',
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: 'grid', gridAutoFlow: 'column', gridAutoColumns: 112,
      alignItems: 'start', columnGap: 'var(--card-gap)' }}>
      {['곰인형이 되.', '여기가 헤네시스인지 카톡인지', '난 수련회 안 가'].map((t) => (
        <MediaCard key={t} src={그림} href="#" title={t} ratio="4 / 5" boxed size="sm" tint="rgb(253 235 235)" />
      ))}
    </div>
  ),
};

export const Grid = {
  name: '목록',
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))',
      alignItems: 'start', gap: 'var(--spacing-4)' }}>
      {['곰인형이 되.', '여기가 헤네시스인지 카톡인지', '난 수련회 안 가'].map((t) => (
        <MediaCard key={t} src={그림} href="#" title={t} ratio="4 / 5"
          meta={<span className="text-label-sm"><StatLine likes={3} takes={8} /></span>} />
      ))}
    </div>
  ),
};
