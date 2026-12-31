import { useState } from 'react';
import LayerPopup from './LayerPopup';
import Button from '../Button/Button';

export default {
  title: 'Components/LayerPopup',
  component: LayerPopup,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
레이어 팝업. 뷰포트 너비에 따라 자동으로 분기된다.

**분기 기준**
- PC (≥768px) → 중앙 **모달**
- PC (≥768px) + \`desktopType="page"\` → **풀 페이지**. 몰입하는 편집 화면(EditFrame)이 쓴다
- Mobile (<768px) + \`mobileType="sheet"\` → **바텀 시트** (핸들 드래그 가능)
- Mobile (<768px) + \`mobileType="page"\` → **풀 페이지**
- CSS 변수 \`--layer-page-top\` → 스크림(오버레이)과 페이지가 그 높이부터 표시된다(기본값 0). 주소를 가진 페이지에서 공통 헤더를 남겨야 할 때 사용처가 헤더 높이를 넣는다(짤 편집기)
- \`still\` → 등장 효과 없이 바로 표시된다. 편집 화면처럼 모달이 아니라 페이지로 보여야 할 때 쓴다

---

### 모바일에서 시트와 페이지 고르기

**바텀 시트는 하던 일을 잠깐 멈췄다가 언제든 원래 맥락으로 돌아갈 수 있어야 할 때만 쓴다.** 시트는 바깥을 누르거나 아래로 드래그하면 바로 닫히는 가벼운 레이어다.

두 가지를 차례로 묻는다.

1. **돌아갈 맥락이 있나.** 잠깐 보고·고르고·닫는다 → 2번으로. 이 일에 **몰입**해야 한다(깊은 편집, 마무리 단계) → **페이지**. 짧아도 페이지다
2. **일이 가벼운가.** 한 화면에서 금방 끝난다 → **시트**. 입력 필드가 여럿이거나 단계가 있거나 길게 스크롤한다 → **페이지**(시트는 실수로 닫혀 적은 것을 잃기 쉽다)

**둘 다 가볍게 들렀다 가는 일일 때만 시트다.** 하나라도 걸리면 페이지다.

- **한 흐름 안에서 이어 여는 팝업은 앞 팝업의 형태를 따른다**(말풍선 편집 → 이미지 만들기).
- 단, **값 하나를 골라 넣고 바로 돌아오는 팝업(피커)은 흐름 안에 있어도 시트다**(이미지 만들기 안의 말풍선 고르기, 편집 중 이모지 고르기).

| 팝업 | 맥락 | 무게 | 형태 |
|---|---|---|---|
| 내 테마 목록 | 잠깐 보고 닫거나 하나 불러온다 | 목록 하나 | 시트 |
| 테마 보관 | 편집 중 잠깐 저장하고 돌아간다 | 입력 필드 하나 | 시트 |
| 도움말·QnA | 읽고 닫는다 | 입력 없음 | 시트 |
| 말풍선 편집 | 딥한 편집이라 그 안에 몰입한다 | 단계 여럿 | 페이지 |
| 이미지 만들기 (말풍선 편집에서 연다) | 말풍선 편집과 한 흐름 | | 페이지 (앞 팝업을 따른다) |
| 말풍선 고르기 (이미지 만들기 안) | 하나 골라 넣고 돌아온다 | 목록 하나 | 시트 (피커) |
| 이모지 고르기 | 하나 골라 넣고 돌아온다 | 목록 하나 | 시트 (피커) |
| 내보내기 | 편집을 끝낸 마무리 단계라 몰입한다 | 입력 필드 여럿 | 페이지 |

PC(≥768px)는 이 구분 없이 가운데 모달이다.

---

### 바텀 시트 동작 규칙

#### 높이 (initialSnap)
| 값 | 설명 |
|---|---|
| \`'auto'\` | 콘텐츠 높이에 맞춤. 최대 90% (기본값) |
| \`20\` | 화면의 20% 높이로 열림 |
| \`50\` | 화면의 50% 높이로 열림 |
| \`90\` | 화면의 90% 높이로 열림 |

#### 스냅 (snapPoints)
| 값 | 설명 |
|---|---|
| \`[]\`·없음 | 스냅 없음. 내용 높이로 열린다. 위로 드래그해도 늘어나지 않고, 놓으면 내용 높이로 돌아간다 |
| \`[20, 50, 90]\` | 드래그한 방향의 다음 스냅 포인트로 이동 |

#### 닫힘 여부 (closeable)
| 값 | 설명 |
|---|---|
| \`true\` | 드래그·ESC 키·오버레이 클릭으로 닫힘 (기본값) |
| \`false\` | 드래그로 닫히지 않음. 최소 높이는 20%. X 버튼으로만 닫힘 |

#### 드래그 방향으로 스냅
\`snapPoints\`가 있으면 핸들을 조금만(8px) 드래그해도 드래그한 방향의 다음 스냅으로 넘어간다.
- 위로 드래그하면 더 높은 스냅으로, 아래로 드래그하면 더 낮은 스냅으로 간다. 가장 낮은 스냅에서 내리면 닫힌다(\`closeable\`일 때)
- 8px보다 덜 움직였으면 원래 스냅으로 돌아간다. **탭으로는 높이가 바뀌지 않는다**
- 손을 뗀 높이가 가장 낮은 스냅의 85%보다 낮으면 어느 스냅에서 시작했든 **한 번에 닫힌다**

#### 스냅 없는 시트 닫기
시트 높이의 12%(56px를 넘지 않게)만 아래로 드래그해도 닫힌다. 덜 드래그하면 제자리로 돌아간다.

#### 드래그 영역
- 헤더(핸들·제목·닫기 버튼 행) 어디서든 드래그한다
- 본문은 **스크롤이 맨 위일 때 아래로 드래그하면** 시트가 내려가고(닫히고), 그 밖에는 본문이 스크롤된다. 위나 옆으로 먼저 움직이면 본문·가로 스크롤 영역이 제스처를 가져간다
- 입력 필드·슬라이더·컬러 피커처럼 자체 드래그를 쓰는 요소(\`role="slider"\`) 위에서 시작한 드래그는 받지 않는다

**dim**
기본은 뒤에 어두운 스크림을 깐다. \`dim={false}\`면 스크림이 투명해 뒤가 그대로 보인다. 바깥을 누르면 닫히는 것은 같다.
값을 고르는 동안 뒤 화면이 바뀌는 것을 보여야 하는 팝업에 쓴다(컬러 피커).

**description**
제목 아래 설명 한 줄. 헤더 안에 들어가므로 본문을 스크롤해도 사라지지 않는다. 팝업이 무엇을 하는 곳인지 한 줄로 말할 때 쓴다. 한 줄을 넘는 설명이나 주의사항은 본문에 둔다.

**toolbar**
헤더 아래 항상 보이는 영역. 본문만 스크롤된다. 본문을 스크롤해도 누를 수 있거나 보여야 하는 것을 둔다.
- 검색 필드·카테고리 탭처럼 목록을 스크롤해도 누를 수 있어야 하는 것(이모지 고르기)
- 팝업 안 값으로 바뀌는 결과를 보여 주는 **미리보기**. 미리보기가 있는 팝업은 미리보기를 여기에 두어 값을 바꾸는 동안 항상 보이게 한다. 좌우 여백은 안에 든 콘텐츠가 주므로 사용처가 본문과 같은 여백(\`--global-padding-l\`·\`-r\`)을 주고, 아래 본문과는 \`spacing-4\`를 띄운다

**footer**
본문 아래 항상 보이는 버튼 영역(하단 고정 영역). 본문만 스크롤되고 footer는 팝업 하단에 고정된다. 입력이 길어도 확인 버튼을 찾아 스크롤하지 않게 할 때 쓴다(내보내기). 여기 배치한 버튼은 footer 너비를 꽉 채운다(둘이면 반씩). 사용처에서 너비를 줄 필요가 없다.

**공통 규칙**
- 열려 있는 동안 뒤 화면 스크롤을 잠근다. 팝업 위에 팝업이 열렸다 닫혀도 아래 팝업이 열려 있으면 잠금은 그대로고, 마지막 팝업이 닫힐 때 푼다
- 팝업 위에 팝업이 열려 있으면 Esc는 맨 위 팝업 하나만 닫는다
- 그 밖의 prop(\`id\`·\`aria-*\` 등)은 패널(\`role="dialog"\`)에 붙는다
- 닫기 버튼(X)의 스크린 리더 이름은 \`closeLabel\`(기본 '닫기')로 바꾼다
- 팝업 전체에 대한 도움말은 제목 옆(\`titleIcon\`)이 아니라 헤더 왼쪽 슬롯(\`headerStart\`)에 가장 낮은 위계 버튼(Button \`quiet\`)으로 둔다(말풍선 만들기의 [꿀팁!])
- 모달 위에 모달 금지. 중첩 레이어 필요 시 풀 페이지 전환 검토
`,
      },
    },
  },
  argTypes: {
    title: { control: 'text' },
    description: { control: 'text' },
    mobileType: {
      control: 'radio',
      options: ['sheet', 'page'],
    },
    initialSnap: {
      control: 'select',
      options: ['auto', 20, 50, 90],
      description: '시트 오픈 시 초기 높이 (% 또는 auto)',
    },
    snapPoints: {
      control: 'object',
      description: '[] = 스냅 없음 | [20,50,90] 등 배열 = 드래그 후 해당 포인트로 스냅',
    },
    closeable: {
      control: 'boolean',
      description: 'false이면 드래그로 닫히지 않으며 최소 20% 유지',
    },
    dim: {
      control: 'boolean',
      description: 'false이면 스크림이 투명하다(바깥을 누르면 닫히는 것은 같다)',
    },
    titleIcon: {
      control: false,
      description: "제목 옆 아이콘 버튼 `{ icon, 'aria-label', onClick }`(Title의 `icon`)",
    },
    titleAction: {
      control: false,
      description: '제목 옆 텍스트 버튼 `{ label, onClick }`(Title의 `action`)',
    },
    headerStart: {
      control: false,
      description: '헤더 왼쪽 슬롯. 뒤로 가기·취소처럼 이 팝업에서 나가는 것을 둔다',
    },
    headerEnd: {
      control: false,
      description: '헤더 오른쪽 슬롯. 주면 닫기 버튼 대신 이것을 둔다(이미지 만들기의 [편집 완료])',
    },
    headerClassName: {
      control: false,
      description: '헤더 여백을 팝업마다 달리 줘야 할 때. `bodyClassName`·`footerClassName`도 같다(캔버스가 팝업을 꽉 채우는 이미지 만들기)',
    },
    isOpen: { control: false },
    onClose: { control: false },
    children: { control: false },
  },
};

const Content = () => (
  <p className="text-body-md" style={{ color: 'var(--color-text-secondary)' }}>
    팝업 콘텐츠가 여기에 들어가요. PC에서는 모달, 모바일에서는 바텀 시트로 렌더됩니다.
  </p>
);

const Demo = (args) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setIsOpen(true)}>팝업 열기</Button>
      <LayerPopup {...args} isOpen={isOpen} onClose={() => setIsOpen(false)}>
        <Content />
      </LayerPopup>
    </>
  );
};

// ── 기본 ──────────────────────────────────────────────
export const Default = {
  name: '기본 (auto height)',
  render: Demo,
  args: {
    title: '팝업 제목',
    mobileType: 'sheet',
    initialSnap: 'auto',
    snapPoints: [],
    closeable: true,
  },
};

// ── initialSnap ────────────────────────────────────────
export const Snap50 = {
  name: 'initialSnap=50, snapPoints=[20,50,90]',
  render: Demo,
  args: {
    title: '50% 오픈',
    mobileType: 'sheet',
    initialSnap: 50,
    snapPoints: [20, 50, 90],
    closeable: true,
  },
  parameters: {
    docs: {
      description: {
        story: '50%로 열리고, 위아래로 조금만 드래그해도 드래그한 방향의 다음 스냅(20/50/90%)으로 이동한다.',
      },
    },
  },
};

export const Snap20 = {
  name: 'initialSnap=20 (Peek)',
  render: Demo,
  args: {
    title: '미리보기',
    mobileType: 'sheet',
    initialSnap: 20,
    snapPoints: [20, 90],
    closeable: true,
  },
  parameters: {
    docs: {
      description: {
        story: '20%로 열려 일부만 노출(peek). 위로 드래그하면 90%로 확장.',
      },
    },
  },
};

// ── closeable=false ────────────────────────────────────
export const Persistent = {
  name: 'closeable=false (퍼시스턴트)',
  render: Demo,
  args: {
    title: '항상 떠있는 시트',
    mobileType: 'sheet',
    initialSnap: 50,
    snapPoints: [20, 50, 90],
    closeable: false,
  },
  parameters: {
    docs: {
      description: {
        story: `
드래그로 닫히지 않는다. 최소 20%까지만 내려가고 그 아래로는 내려가지 않는다.
X 버튼으로만 닫힌다. 오버레이 클릭도 무효.
        `,
      },
    },
  },
};

// ── Full page ──────────────────────────────────────────
export const FullPage = {
  name: '풀 페이지 (mobileType=page)',
  render: Demo,
  args: {
    title: '풀 페이지',
    mobileType: 'page',
    closeable: true,
  },
  parameters: {
    docs: {
      description: {
        story: '`mobileType="page"` — 모바일에서 화면 전체를 덮는 레이어. PC에서는 동일하게 모달.',
      },
    },
  },
};

// ── 왼쪽 도움말 버튼 ──────────────────────────────────
export const HelpTip = {
  name: '왼쪽 도움말 버튼',
  render: Demo,
  args: {
    title: '말풍선 만들기',
    headerStart: <Button variant="quiet" size="sm">꿀팁!</Button>,
  },
};

// ── No title ──────────────────────────────────────────
export const NoTitle = {
  name: '제목 없음',
  render: Demo,
  args: {
    mobileType: 'sheet',
    initialSnap: 'auto',
    closeable: true,
  },
  parameters: {
    docs: {
      description: { story: 'title 없이도 closeable=true이면 헤더 영역과 X 버튼이 표시된다.' },
    },
  },
};
