import MenuItem from './MenuItem';

export default {
  title: 'Components/MenuItem',
  component: MenuItem,
  parameters: {
    docs: {
      description: {
        component: `Popover와 바텀 시트·모달(LayerPopup) 안에 들어가는 짧은 메뉴 항목.

화면을 채우는 목록의 항목은 ListItem을 쓴다. ListItem을 팝오버에 쓰면 팝오버가 의도보다 커진다.
\`size\`는 팝오버·바텀 시트·모달 안이면 \`md\`, 화면을 덮는 Drawer 안이면 \`lg\`다.
\`sm\`은 Drawer에서 \`lg\` 항목보다 한 단계 낮출 \`subtle\` 항목에만 쓴다.

### 앞 아이콘은 달지 않는다

덕꾸 앱과 같게 텍스트만 둔다. 고를 것이 이미지면(말풍선 썸네일, 배경 비율 상자) 그 이미지만 \`leading\`에 둔다.

### 여백 (sm, md)

sm·md 항목은 텍스트가 패널의 본문 여백 선에 그대로 맞춰진다. 항목마다 밖으로 빼거나 들이지 않는다.

### 이름에 딸린 것 (sub)

날짜처럼 이름에 딸린 것은 끝(trailing)이 아니라 \`sub\`로 이름 아래에 둔다.

### 링크 항목 (href)

다른 페이지로 가는 항목은 \`href\`를 준다. 버튼이 아니라 링크(a)라 새 탭으로 열기·주소 복사가 된다.
Drawer 메뉴처럼 목적지가 여럿인 곳에 쓴다.

### subtle

자주 찾지 않는 항목을 한 그룹으로 낮출 때 쓴다(이용약관, 개인정보처리방침, 로그아웃).

### critical

DB의 데이터가 영구적으로 지워지는 일에만 쓴다. 되돌릴 수 있거나 화면 안에서만 끝나는 일(초기화, 로그아웃, 닫기)에는 쓰지 않는다.
`,
      },
    },
  },
  argTypes: {
    variant: { control: 'radio', options: ['normal', 'critical', 'subtle'] },
    size: { control: 'radio', options: ['sm', 'md', 'lg'] },
  },
  decorators: [
    (Story) => (
      /* Popover 패널을 흉내낸다 */
      <div style={{
        minWidth: 180, padding: '4px 20px', borderRadius: 12,
        background: 'var(--color-bg-default)',
        boxShadow: 'var(--shadow-overlay)',
      }}>
        <Story />
      </div>
    ),
  ],
};

export const Default = { args: { label: '로그아웃' } };
export const Sub = { name: '이름 아래 날짜', args: { label: '봄 테마', sub: '10월 27일' } };

export const Critical = { args: { label: '계정 지우기', variant: 'critical' } };

export const Disabled = { args: { label: '내려받기', disabled: true } };

export const 그림 = {
  name: '고를 것이 이미지일 때',
  render: () => (
    <>
      <MenuItem label="정사각형" trailing="1:1"
        leading={<span style={{ width: 20, height: 20, border: '1.5px solid var(--color-border-strong)', borderRadius: 2 }} />} />
      <MenuItem label="와이드" trailing="16:9"
        leading={<span style={{ width: 28, height: 16, border: '1.5px solid var(--color-border-strong)', borderRadius: 2 }} />} />
    </>
  ),
};
export const Sizes = {
  name: '크기',
  render: () => (
    <div style={{ display: 'grid', gap: 'var(--spacing-4)', width: 260 }}>
      <div>
        <p className="text-label-xs" style={{ margin: '0 0 4px', color: 'var(--color-text-secondary)' }}>
          md — 팝오버·바텀 시트·모달 안
        </p>
        <MenuItem label="배경화면 초기화" />
      </div>
      <div>
        <p className="text-label-xs" style={{ margin: '0 0 4px', color: 'var(--color-text-secondary)' }}>
          lg — 화면을 덮는 서랍 안
        </p>
        <MenuItem label="카톡테마 만들기" size="lg" />
      </div>
      <div>
        <p className="text-label-xs" style={{ margin: '0 0 4px', color: 'var(--color-text-secondary)' }}>
          sm — 서랍 안에서 한 단계 낮춘 항목
        </p>
        <MenuItem label="이용약관" size="sm" variant="subtle" />
      </div>
    </div>
  ),
};
