import Button from '../Button';
import BottomCta from './BottomCta';
import heartWebp from './story-heart.webp';

const HEART = <img src={heartWebp} alt="" draggable="false" />;

export default {
  title: 'Components/BottomCta',
  component: BottomCta,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
하단 고정형 버튼. 게시글 상세(유저 템플릿·공식 템플릿·배경화면 자랑) 하단에 고정되어 그 게시글의 주요 액션을 받는다.

| prop | 쓰는 법 |
|---|---|
| \`children\` | 주 버튼. **\`Button primary\` 하나**. 남은 너비를 다 쓴다. 안 주면 좋아요 버튼 하나만 바 가운데에 표시된다(그 게시글의 액션이 좋아요뿐일 때) |
| \`like\` | 주면 주 버튼 왼쪽에 좋아요 버튼이 표시된다. \`{ pressed, onClick, ref, icon, label }\`. \`label\`은 스크린 리더 이름(기본 '좋아요')이다. \`icon\`은 버튼 안 하트 이미지 \`<img>\`이고 항상 넘긴다. 숫자는 넣지 않는다. 숫자는 게시글의 통계 행(\`PostMeta\` \`stats\`)에 둔다 |
| \`position\` | \`fixed\` 페이지 전체가 스크롤되는 화면. \`sticky\` 자체 스크롤 컨테이너 안에서 스크롤되는 화면에서 그 컨테이너 맨 끝에 둔다 |
| \`width\`·\`gutter\` | 버튼 바가 맞출 본문 컬럼 너비와 좌우 여백(px). 버튼 가장자리가 본문 가장자리와 같은 선에 정렬된다. 기본 488·16 |

**좋아요 버튼은 주 버튼보다 눈에 띄면 안 된다.** 하트는 항상 이미지(\`<img>\`)로 넘긴다. 카톡테마 메이커·배경화면 메이커는 손그림 하트 이미지를 넘긴다.

**사용처가 지킬 것**
- \`fixed\`면 본문 아래에 버튼 바 높이(72px 남짓)만큼 여백을 둔다. 안 두면 마지막 콘텐츠가 버튼 바에 가려진다
- 한 화면에 하나만 둔다
        `,
      },
    },
  },
};

export const Default = {
  name: '좋아요 + 주 버튼',
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ height: 160, position: 'relative', overflow: 'auto' }}>
      <div style={{ height: 240 }} />
      <BottomCta position="sticky" like={{ pressed: false, onClick: () => {}, icon: HEART }}>
        <Button variant="primary">이 템플릿으로 테마 만들기</Button>
      </BottomCta>
    </div>
  ),
};

export const Liked = {
  name: '좋아요를 누른 뒤',
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ height: 160, position: 'relative', overflow: 'auto' }}>
      <div style={{ height: 240 }} />
      <BottomCta position="sticky" like={{ pressed: true, onClick: () => {}, icon: HEART }}>
        <Button variant="primary">이 템플릿으로 테마 만들기</Button>
      </BottomCta>
    </div>
  ),
};

export const LikeOnly = {
  name: '좋아요만',
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ height: 160, position: 'relative', overflow: 'auto' }}>
      <div style={{ height: 240 }} />
      <BottomCta position="sticky" like={{ pressed: false, onClick: () => {}, icon: HEART }} />
    </div>
  ),
};
