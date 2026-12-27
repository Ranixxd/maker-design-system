import { useState } from 'react';
import TopNav, { TopNavItem } from './TopNav';
import Icon from '../Icon';
import IconButton from '../IconButton';

export default {
  title: 'Components/TopNav',
  component: TopNav,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: `
페이지 상단에 고정되는 메뉴. **주소가 따로 있는 페이지 사이를 이동할 때** 쓴다. 페이지마다 맨 위에 하나만 둔다.

**SegmentedControl과 바꿔 쓰지 않는다**
- 다른 페이지로 이동한다 → **TopNav**
- 한 페이지 안에서 화면이나 모드를 바꾼다 → **SegmentedControl**. TopNav 아래 본문에 둔다

**항목 (TopNavItem)**
- 항목은 링크(\`a\`)다. \`href\`를 꼭 준다. 클라이언트 라우팅은 \`onClick\`에서 처리하고, 새 탭으로 여는 조합 키(⌘, Ctrl, Shift)는 브라우저에 맡긴다
- 현재 페이지의 항목 하나에만 \`current\`를 준다. 메뉴에 없는 페이지에서는 아무 항목에도 주지 않는다
- 레이블 앞 그림은 \`leading\`에 넣는다. 20x20으로 표시된다
- 열 수 있는 페이지만 항목으로 둔다

**슬롯**
- \`logo\`: 홈으로 가는 링크. 높이는 34px까지
- \`trailing\`: 메뉴 버튼이나 언어 선택 하나. 스크롤되지 않고 항상 보인다

**넘칠 때**: 항목만 가로로 스크롤되고 가려진 쪽 끝이 흐려진다. 현재 항목이 가려져 있으면 보이는 위치로 스크롤한다.

**아래에 이어 고정할 것**은 \`top: var(--top-nav-height)\`로 둔다. safe area가 포함된 높이다.

\`label\`은 \`nav\`의 이름이다. 스크린 리더가 읽으므로 꼭 준다.
        `,
      },
    },
  },
  argTypes: { logo: { control: false }, trailing: { control: false }, children: { control: false } },
};

const Demo = ({ names, icons, trailing, start = 0 }) => {
  const [now, setNow] = useState(start);
  return (
    <TopNav label="주요 메뉴" trailing={trailing}
      logo={<a href="#home" className="text-heading-xs" style={{ color: 'var(--color-text-brand)', textDecoration: 'none' }}>로고</a>}>
      {names.map((name, i) => (
        <TopNavItem key={name} href={`#${i}`} current={i === now} leading={icons && <Icon name={icons[i]} size="sm" />}
          onClick={(event) => { event.preventDefault(); setNow(i); }}>
          {name}
        </TopNavItem>
      ))}
    </TopNav>
  );
};

const Menu = <IconButton icon="Menu" size="sm" aria-label="메뉴" />;

export const Default = {
  name: '기본',
  parameters: { controls: { disable: true } },
  render: () => <Demo names={['이모티콘', '배너', '블로그']} trailing={Menu} />,
};

export const WithLeading = {
  name: '레이블 앞 그림',
  parameters: { controls: { disable: true } },
  render: () => <Demo names={['이모티콘', '배너', '블로그']} icons={['Smile', 'Image', 'Pencil']} trailing={Menu} />,
};

export const Overflow = {
  name: '넘칠 때',
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ width: 320 }}>
      <Demo start={3} names={['테마 만들기', '배경 만들기', '짤 만들기', '음식 사진', '블로그']} trailing={Menu} />
    </div>
  ),
};
