import Popover from './Popover';
import MenuItem from '../MenuItem/MenuItem';
import IconButton from '../IconButton/IconButton';
import Button from '../Button/Button';

export default {
  title: 'Components/Popover',
  component: Popover,
  parameters: {
    docs: {
      description: {
        /* 마크다운 문단을 템플릿 리터럴의 줄바꿈으로 나눈다 */
        component: `트리거 옆에 붙어 표시되는 작은 패널. 바깥을 누르거나 Esc를 치면 닫히고,
닫힐 때 포커스가 트리거로 돌아온다. LayerPopup 위에 노출된 Popover에서 Esc를 누르면 Popover만 닫힌다.

화면을 덮고 집중을 가져가야 하면 LayerPopup을 쓴다. Popover는 잠깐 선택하고 끝나는 작업에 쓴다.

ARIA의 menu role을 붙이지 않는다. 화살표 키 이동을 지원하지 않으면서 role만 붙이면 스크린 리더가
되지 않는 조작을 안내한다.

### side·align은 희망이지 확정이 아니다

열린 뒤 위치를 측정해, 화면 밖으로 나가면 가로로는 안쪽으로 밀어 넣고 세로로는 위아래를 뒤집는다.
사용처가 트리거 위치를 계산해 넘기지 않는다.

### 높이

펼친 방향에 남은 높이와 화면의 90% 중 작은 것까지 늘고, 넘치는 만큼 패널 안에서 스크롤한다.

### portal

트리거가 스크롤되는 리스트 안이나 자체 stacking context를 만드는 컨테이너(transform이 걸린 시트 등) 안에 있으면
\`portal\`을 켠다. 켜지 않으면 패널이 컨테이너에 잘리거나 옆 행·헤더 아래로 가려진다. 켜도 side·align·화면 밖 보정은 같다.

### 안에 무엇을 담나

- MenuItem만 담는 영역이 아니다. 아래 "계정 메뉴"처럼 텍스트와 버튼을 섞어도 된다
- 성격이 다른 행("지금 누구인지" 적은 행과 "누르면 동작이 실행되는" 행)이 한 패널에 있으면 Divider로 가를 수 있다
- 행이 두세 개뿐이면 나누지 않는다. 같은 종류의 행 사이에도 선을 긋지 않는다
- 패널이 좌우 여백을 갖는다. 담는 행(MenuItem 등)에 좌우 여백을 따로 주지 않는다`,
      },
    },
  },
  argTypes: {
    side:  { control: 'radio', options: ['bottom', 'top'], description: '트리거의 어느 쪽에 펼칠지' },
    align: { control: 'radio', options: ['start', 'end'], description: '트리거의 어느 변에 맞출지' },
    trigger: { control: false, description: '여는 요소. ref를 받을 수 있어야 한다(IconButton·Button 가능)' },
    children: { control: false, description: '함수로 주면 `close`를 받는다: `(close) => ReactNode`' },
    label: { control: 'text', description: '패널의 이름(`aria-label`)' },
  },
};

export const Default = {
  args: { side: 'bottom', align: 'end' },
  render: (args) => (
    <div style={{ display: 'flex', justifyContent: 'center', padding: 80 }}>
      <Popover
        {...args}
        label="더보기"
        trigger={<IconButton icon="MoreHorizontal" aria-label="더보기" />}
      >
        {(close) => (
          <>
            <MenuItem label="이름 바꾸기" onClick={close} />
            <MenuItem label="초기화" onClick={close} />
          </>
        )}
      </Popover>
    </div>
  ),
};

export const 계정메뉴 = {
  name: '계정 메뉴 (섞어 쓰기)',
  render: () => (
    <div style={{ display: 'flex', justifyContent: 'flex-end', padding: 80 }}>
      <Popover
        label="내 계정"
        align="end"
        trigger={<IconButton icon="User" aria-label="내 계정" />}
      >
        {(close) => (
          /* 두 행의 텍스트 시작점이 패널 좌우 여백에 맞는지 본다 */
          <div style={{ minWidth: 176 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span className="text-label-md" style={{ flex: 1, color: 'var(--color-text-secondary)' }}>바다코끼리</span>
              <IconButton icon="Pencil" size="sm" aria-label="닉네임 바꾸기" onClick={close} />
            </div>
            <MenuItem label="로그아웃" onClick={close} />
          </div>
        )}
      </Popover>
    </div>
  ),
};

export const 위로펴기 = {
  name: '위로 펴기 (하단 바)',
  render: () => (
    <div style={{ display: 'flex', justifyContent: 'center', paddingBlockStart: 160, paddingBlockEnd: 16 }}>
      <Popover side="top" align="end" label="더보기" trigger={<Button variant="neutral">더보기</Button>}>
        {(close) => <MenuItem label="배경화면 초기화" onClick={close} />}
      </Popover>
    </div>
  ),
};

/* 왼쪽 끝 트리거에 align='end'로 패널이 화면 밖으로 나가는 경우. 열린 뒤 밀어 넣는지 본다 */
export const 화면밖보정 = {
  name: '화면 밖으로 나갈 때 (자동 보정)',
  parameters: { docs: { description: { story: '트리거가 화면 끝에 붙어 패널이 밖으로 나가면, 열린 뒤 위치를 측정해 화면 안으로 밀어 넣는다. 세로로 넘칠 때는 밀지 않고 뒤집는다(밀면 트리거를 가린다).' } } },
  render: () => (
    <div style={{ display: 'flex', justifyContent: 'space-between', padding: '40px 0' }}>
      <Popover label="왼쪽 끝" align="end" trigger={<IconButton icon="User" size="sm" aria-label="왼쪽 끝" />}>
        {(close) => <MenuItem label="왼쪽 끝인데 align=end" onClick={close} />}
      </Popover>
      <Popover label="오른쪽 끝" align="start" trigger={<IconButton icon="User" size="sm" aria-label="오른쪽 끝" />}>
        {(close) => <MenuItem label="오른쪽 끝인데 align=start" onClick={close} />}
      </Popover>
    </div>
  ),
};
