import WaveSection from './WaveSection';
import Disclosure from '../Disclosure';
import Footer, { FooterLink } from '../Footer';

export default {
  title: 'Components/WaveSection',
  component: WaveSection,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: `
페이지의 기능이 끝나는 곳 아래에 설명 글을 담아 **기능과 설명을 구분하는 영역**.
페이지의 할 일을 다 본 뒤 더 알고 싶은 사람이 읽는 긴 글(소개, 쓰는 법, 자주 묻는 질문)을 둔다. 페이지마다 하나만 둔다.

**푸터가 아니다.** 텍스트 링크 행은 \`Footer\`가 맡는다. 설명 글 없이 링크만 담을 때는 WaveSection을 쓰지 않고 \`Footer\`만 페이지 맨 아래에 둔다.

**부품은 레이아웃과 텍스트 스타일만 맡는다.** 텍스트는 \`children\`으로 바로 넣는다.
소제목은 \`h2\`(또는 \`h3\`)에 \`text-heading-xs\` 클래스, 문단은 \`p\`, 목록은 \`ul\`, 링크는 \`a\`다. 텍스트는 굵게(bold)를 쓰지 않는다.

**\`footer\` 슬롯**에는 \`<Footer onMuted>\`를 넣는다. 설명 글 아래 맨 끝에 배치된다.

**\`children\`은 \`article\` 태그로 감싼다.** 검색 로봇이 본문으로 읽게 하려는 것이다. \`footer\` 슬롯은 태그로 감싸지 않는다. \`Footer\`가 \`footer\` 태그로 렌더링되므로 다시 감싸지 않는다.

**부품은 가운데 정렬된 본문 컨테이너 안에 둔다.** 물결 모양과 배경은 자동으로 페이지 가로 끝까지 펼쳐진다.
내부 스크롤되는 컨테이너 안에 둘 때는 그 컨테이너에 \`container-type: inline-size\`를 준다.

**쓰지 않는 곳**: 페이지 중간의 섹션 구분(Divider나 배경 채움으로 나눈다), 버튼이나 액션이 있는 영역.
        `,
      },
    },
  },
};

const Page = ({ children }) => (
  <div style={{ maxWidth: 480, margin: '0 auto', padding: '0 var(--spacing-4)' }}>
    <div className="text-body-md" style={{ padding: 'var(--spacing-10) 0', color: 'var(--color-text-default)' }}>페이지 본문</div>
    {children}
  </div>
);

const footer = (
  <Footer onMuted>
    <FooterLink href="#">링크 하나</FooterLink>
    <FooterLink href="#">링크 둘</FooterLink>
    <FooterLink href="#">링크 셋</FooterLink>
  </Footer>
);

export const Default = {
  name: '기본',
  render: () => (
    <Page>
      <WaveSection footer={footer}>
        <h2 className="text-heading-xs">이 페이지는 무엇을 하나요</h2>
        <p>여기에 페이지를 소개하는 글이 들어간다. 글은 본문 폭에 서고, 물결과 바탕만 페이지 끝까지 펴진다.</p>
        <h2 className="text-heading-xs">이렇게 써요</h2>
        <ul>
          <li>목록은 왼쪽을 spacing-5 들이고 줄 사이를 spacing-1 띄운다.</li>
          <li>글 사이의 <a href="#">링크</a>는 밑줄 없이 링크 색으로만 드러난다.</li>
        </ul>
        <p>문단끼리는 spacing-3 떨어진다.</p>
      </WaveSection>
    </Page>
  ),
};

export const WithDisclosure = {
  name: '자주 묻는 질문을 넣은 것',
  render: () => (
    <Page>
      <WaveSection footer={footer}>
        <h2 className="text-heading-xs">자주 묻는 질문</h2>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 'var(--spacing-3)' }}>
          <Disclosure title="첫 번째 질문">첫 번째 답이 들어간다.</Disclosure>
          <Disclosure title="두 번째 질문">두 번째 답이 들어간다.</Disclosure>
          <Disclosure title="세 번째 질문">세 번째 답이 들어간다.</Disclosure>
        </div>
      </WaveSection>
    </Page>
  ),
};
