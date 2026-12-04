import ListBox, { ListBoxItem } from './ListBox';
import IconButton from '../IconButton/IconButton';

export default {
  title: 'Components/ListBox',
  component: ListBox,
  parameters: {
    docs: {
      description: {
        component: `리스트 박스. 어느 배경 위에서나 쓴다. 행 사이에 구분선을 긋지 않는다.

### 행 (ListBoxItem)

- 누르는 동안만 pressed 상태가 표시된다
- 날짜 같은 보조 정보는 \`sub\`로 \`label\` 아래에 둔다
- 끝의 [⋯]는 \`trailing\`에 넘긴다. 행 버튼 밖에 따로 배치된다(버튼 안에 버튼을 넣을 수 없다)

### 그룹 위 레이블

레이블은 사용처가 둔다. \`heading-xs\`, ListBox와 간격 12를 둔다.

### MenuItem과 바꿔 쓰지 않는다

MenuItem은 Popover·시트 안의 선택 항목이고, ListBox는 화면에 배치되는 리스트다.`,
      },
    },
  },
};

export const Default = {
  render: () => (
    <div style={{ width: 340 }}>
      <ListBox>
        {['봄 테마', '2026.10.27'].map((name) => (
          <ListBoxItem key={name} label={name} sub="10월 27일"
            trailing={<IconButton icon="MoreHorizontal" size="sm" variant="neutral-weak" aria-label="더보기" />} />
        ))}
      </ListBox>
    </div>
  ),
};

export const 레이블과함께 = {
  name: '그룹 위 레이블',
  render: () => (
    <div style={{ width: 340, display: 'grid', gap: 'var(--spacing-3)' }}>
      <h3 className="text-heading-xs" style={{ margin: 0 }}>보관한 테마</h3>
      <ListBox>
        <ListBoxItem label="봄 테마" sub="10월 27일" />
      </ListBox>
    </div>
  ),
};
