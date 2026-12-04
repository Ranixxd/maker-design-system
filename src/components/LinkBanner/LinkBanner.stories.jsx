import LinkBanner, { linkBannerClip } from './LinkBanner';

export default {
  title: 'Components/LinkBanner',
  component: LinkBanner,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
화면 안에서 다른 곳으로 보내는 한 줄 배너.

**쓰는 곳**
- 출처로 보낼 때: 템플릿 상세의 "○○님의 ○○ 테마를 활용했어요"

**규칙**
- \`href\`가 있으면 링크, \`onClick\`만 있으면 버튼이다. 배너 전체가 클릭 영역이다.
- 둘 다 없으면 갈 곳이 없는 배너다(\`>\` 없음). 원작 글이 지워져 이름만 남았을 때처럼, 같은 영역에 알리기만 할 때 쓴다.
- 부모 컨테이너 너비를 가득 채운다. 위아래 간격은 사용처가 margin으로 정한다.
- 텍스트는 한 줄이다. 넘칠 수 있는 조각만 \`linkBannerClip\`으로 감싼다. 그 조각만 말줄임되고 앞뒤 텍스트는 잘리지 않는다.
- 아무것도 감싸지 않은 긴 텍스트는 말줄임 없이 잘린다. 길어질 수 있는 텍스트면 반드시 한 조각을 감싼다.
- \`media\`: 텍스트 앞에 작은 이미지 묶음을 둔다. 이미지 크기는 사용처가 정하고, 배너 높이는 이미지를 따라 커진다.
- \`wrap\`: 텍스트가 한 줄에 다 들어가지 않는 안내 배너에 켠다. 텍스트가 줄바꿈된다. 이때는 \`linkBannerClip\`을 쓰지 않는다.
        `,
      },
    },
  },
  argTypes: {
    children: { control: 'text' },
    href: { control: 'text' },
  },
  decorators: [(Story) => <div style={{ maxWidth: 360 }}><Story /></div>],
};

export const Link = {
  name: '링크',
  args: { href: '#', children: '배경 만들기를 자세히 알고 싶다면?' },
};

export const Clip = {
  name: '한 조각만 말줄임',
  render: () => (
    <LinkBanner onClick={() => {}}>
      도토리님의 <span className={linkBannerClip}>봄날의 산책길에서 만난 작은 고양이와 벚꽃</span> 테마를 활용했어요
    </LinkBanner>
  ),
};

export const Static = {
  name: '갈 곳이 없을 때',
  args: { children: '도토리님의 테마를 활용했어요' },
};

const 견본 = (색) => <span style={{ width: 32, height: 32, borderRadius: 8, background: 색 }} />; /* @token-ok 스토리용 예시 이미지 */

export const Media = {
  name: '이미지와 두 줄 텍스트',
  render: () => (
    <LinkBanner href="#" wrap media={<>{견본('#fde7a0')}{견본('#fde4ef')}{견본('#e3fbe1')}</>}>
      앱에서 더 많은 말풍선을 사용해 보세요. 글이 길면 다음 줄로 넘어가요
    </LinkBanner>
  ),
};
