import Footer, { FooterLink } from './Footer';
import WaveSection from '../WaveSection';

export default {
  title: 'Components/Footer',
  component: Footer,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
페이지 맨 아래에 배치하는 텍스트 링크 행. 이용약관, 개인정보처리방침, 문의처럼 **문서 페이지로 가는 링크**를 둔다.
페이지마다 하나만 둔다.

**배치**
- 페이지에 \`WaveSection\`이 있으면 그 \`footer\` 슬롯에 넣고 \`onMuted\`를 켠다. 간격은 WaveSection이 정한다
- 없으면 페이지 맨 아래에 바로 둔다. 본문과의 간격(\`spacing-8\`)은 사용처가 준다

**링크 (FooterLink)**
- \`a\`로 렌더링된다. \`href\`를 꼭 준다. 클라이언트 라우팅은 \`onClick\`에서 처리한다
- 외부 사이트 링크에는 \`target="_blank"\`와 \`rel="noopener"\`를 준다

**\`credit\`**: 링크 위에 두는 이미지 출처 한 줄. 텍스트 스타일은 사용처가 정한다.

**\`onMuted\`**: 회색 배경 위에 놓일 때 켠다. \`credit\`의 색은 바꾸지 않는다.

**쓰지 않는 곳**: 설명 글. \`footer\` 태그로 렌더링되어 본문으로 읽히지 않으므로 \`WaveSection\`의 \`children\`에 넣는다.
        `,
      },
    },
  },
  argTypes: { credit: { control: false }, children: { control: false } },
};

const links = ['의견 보내기', '자주 묻는 질문', '이용약관', '개인정보처리방침']
  .map((name) => <FooterLink key={name} href="#">{name}</FooterLink>);

const credit = (
  <p className="text-label-xs" style={{ margin: 0, color: 'var(--color-text-secondary)' }}>이미지 출처: 이름, 라이선스</p>
);

export const Default = {
  name: '기본',
  args: { children: links },
};

export const WithCredit = {
  name: '이미지 출처가 있을 때',
  args: { children: links, credit },
};

export const InWaveSection = {
  name: 'WaveSection 안',
  parameters: { layout: 'fullscreen', controls: { disable: true } },
  render: () => (
    <div style={{ maxWidth: 480, margin: '0 auto', padding: '0 var(--spacing-4)' }}>
      <WaveSection footer={<Footer onMuted credit={credit}>{links}</Footer>}>
        <h2 className="text-heading-xs">이 페이지는 무엇을 하나요</h2>
        <p>여기에 페이지를 소개하는 글이 들어간다.</p>
      </WaveSection>
    </div>
  ),
};
