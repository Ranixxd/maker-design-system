import { useState } from 'react';
import EditFrame from './EditFrame';
import EditCanvas from '../EditCanvas/EditCanvas';
import EditFab from '../EditFab/EditFab';
import Button from '../Button/Button';
import ToolButton from '../ToolButton/ToolButton';
import Chip from '../Chip/Chip';
import Switch from '../Switch/Switch';

export default {
  title: 'Components/EditFrame',
  component: EditFrame,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
편집 화면의 틀. 이미지를 캔버스 위에 놓고 고치는 화면은 모두 이 틀을 쓴다(말풍선 편집, 타일 이미지 크기 정하기, 짤 만들기, 부적 만들기).

**영역은 셋이다.** 헤더(탑 액션) / 본문(캔버스) / 하단 고정 영역(\`footer\`, 툴바). 영역 사이에 구분선을 긋지 않는다.

**틀이 정하는 것**
- **헤더:** 왼쪽은 취소·뒤로가기처럼 물러나는 일, 오른쪽은 끝내는 일이다. 위치를 맞바꾸거나 한쪽에 다른 일을 두지 않는다
  - 오른쪽 레이블은 [편집 완료]다. [완성]·[완료]만 쓰지 않는다. 왼쪽은 [편집 취소]
  - 맥락에 따라 오른쪽이 [저장]일 수 있다
  - 레이블은 바꾸지 않는 것이 기본이다. 편집 안에서 한 단계 더 들어갈 때만(자르기 → [뒤로가기]·[자르기 완료]) \`cancelLabel\`·\`doneLabel\`로 바꾼다
  - 편집 화면이 여러 장 이어지는 흐름에서 다음 편집 화면으로 넘기는 버튼은 [다음]이다(냉장고 얼굴 맞추기 → 캔버스). 마지막 화면은 [편집 완료]
  - 버튼에 id 같은 속성을 더 달려면 \`cancelProps\`·\`doneProps\`
- **캔버스 둘레 안내 텍스트는 무게로 위치를 정한다.** 그 캔버스에서 할 일을 이끄는 텍스트는 캔버스 바로 위 한 줄(\`hint\`), 결과나 기능을 덧붙여 알리는 보조 텍스트는 캔버스 아래 한 줄(\`below\`)에 둔다
- **안내(\`hint\`) 문구는 셋 중 하나다.** 선택 박스·핸들이 조작법을 보여 주므로 안내는 무엇을 하는 캔버스인지만 말한다
  - 개체나 배경을 조절하는 캔버스: "사진을 조절해요."
  - 어떤 모양이나 영역에 맞춰야 하는 캔버스(원, 모양): "사진을 모양에 맞춰주세요."
  - 그 캔버스에만 있는 흐름이 있으면 그 일을 쓴다(말풍선 편집기의 자르기 "필요없는 공간은 잘라내요✂️", 프로필 사진 실루엣의 "크기와 자리를 정해요.")
- **캔버스 아래 한 줄:** \`below\`. 캔버스 이미지에만 걸리는 토글(\`Switch\` 하나 등)이나 보조 안내 한 줄 중 하나를 둔다. 안내 텍스트는 틀이 텍스트 스타일을 입히지 않으므로 사용처가 \`hint\`와 같은 스타일로 준다. 캔버스 내용을 고치거나 더하는 도구는 하단 고정 영역(\`footer\`)이다
  - 높이는 44까지. 두 줄을 두지 않는다. 빈 캔버스 동안은 숨는다
  - FAB(\`fabStart\`·\`fabEnd\`)과 같은 높이에 표시된다. 둘을 같이 쓰면 \`below\` 폭이 양 끝 FAB 사이(본문 폭 − 2 × (16 + 36 + 8))를 넘지 않게 한다
- **캔버스 위 FAB:** \`fabStart\`·\`fabEnd\`에 \`EditFab\`을 하나씩. 부가 기능만 둔다
- **안내와 FAB는 띄워 둔다(absolute).** 있다가 없어져도 캔버스가 움직이지 않는다. 캔버스 둘레에 다른 텍스트·버튼을 더 둘 때도 띄운다
- **하단 고정 영역:** \`footer\`. 캔버스 내용을 고치거나 더하는 도구(툴바·탭·입력 필드)가 여기 온다. 없으면 비워 둔다
  - 내용이 바뀌어 높이가 달라지면 틀이 높이를 재어 부드럽게 전환하고 캔버스도 따라 커지고 작아진다. 사용처는 할 일이 없다. 동작 줄이기(reduced motion) 설정이면 바로 바뀐다

**사용처가 정하는 것**
- 캔버스의 크기와 비율, 캔버스 안에서 일어나는 일
- \`footer\`에 무엇을 몇 행 놓을지

**크기**
- 폰도 PC도 화면을 꽉 채우는 페이지다. 팝업 형태를 고르지 않는다. 편집은 몰입하는 일이라 늘 페이지다(\`LayerPopup\`의 시트·페이지 고르기)
- 한 흐름에서 이어 여는 편집 화면은 같은 크기라 같은 화면이 전환된 것처럼 보인다

**캔버스 위로 떠오르는 바**
- 색 고르기처럼 캔버스 위로 잠깐 떠오르는 바는 \`footer\` 안에 두고 \`bottom: 100%\`로 붙인다(\`footer\` 영역은 \`position: relative\`다)
- 본문 위 색 칩의 선택 상태 표시는 primary다. accent나 채움으로 가르지 않는다
- 바가 캔버스 위 FAB를 덮으면 \`fabOffset\`에 바 높이(px)를 준다. FAB가 그만큼 올라간다
- 색을 고르는 바는 안에 \`ColorPalette align="center"\`를 둔다. 직접 고르기는 \`picker\`로 팔레트가 띄운다

**캔버스 위 개체 다루기** (틀이 그리지 않는다. 캔버스를 만드는 쪽이 지킨다)
- **가운데 스냅은 반드시 있다:** 개체를 옮길 수 있는 캔버스면 캔버스 가운데 근처에서 개체 중심이 저절로 스냅되고, 스냅된 동안 그 축에 점선을 보여 준다. 사진 하나만 맞추는 캔버스(얼굴·부적·프로필 사진 위치 잡기)도 같다
- **비정형으로 잘리는 캔버스는 잘리는 모양을 미리 보인다**(권장): 사각형이 아닌 형태(원 등)로 잘려 템플릿에 들어가면, 캔버스 위에 그 형태를 보이고 밖은 dim(\`bg-overlay\`)으로 덮는다
- **선택 박스는 반드시 있다.** 움직일 수 있는 이미지에는 늘 선택 박스 선이 보인다. 움직이는 것이 하나뿐인 캔버스도 선택 박스를 늘 표시한다
- **선택 박스·핸들·툴바·가운데 점선은 \`ObjectBox\`, 드래그 계산은 \`useObjectDrag\`로 그린다.** 캔버스마다 따로 그리지 않는다

**빈 캔버스(\`empty\`)**
- 사진이 있어야 시작하는 편집은 편집 화면을 바로 열고 캔버스 영역에 점선 박스를 둔다. 따로 사진 고르는 화면·스크림을 두지 않는다
- 박스 안에 만들기 이름과 안내(기본 "사진을 올려주세요", \`''\`이면 안내 줄 없이 이름만)
- 누르면 사진 고르기가 열린다. \`more\`가 있으면 [내 사진]과 \`more\` 항목을 고르는 팝오버가 먼저 뜬다. PC에서는 파일을 드래그 앤 드롭해도 받는다
- \`accept\`(기본 \`image/*\`)에 맞는 파일은 \`onPick(file)\`, 맞지 않는 파일은 \`onReject(file)\`로 온다
- 사진 없이도 시작하는 길이 있으면 \`alt\`로 아래에 두 번째 박스를 둔다(음식 짤의 "또는 표정 넣기 :3"). 누르면 \`alt.onClick\`이 캔버스를 연다
- **기다리는 동안은 텍스트 없이 스피너만.** 사진을 여는 동안 \`busy\`, 두 번째 박스가 준비하는 동안 \`alt.busy\`. 그 박스의 이름·안내가 Spinner 하나로 바뀌고, 두 박스 다 누를 수 없다. "불러오는 중…" 같은 텍스트는 두지 않는다
- 그동안 \`footer\`는 흐리게 가리고 누를 수 없다(inert). [편집 완료]도 비활성이다
- 다른 언어 화면에서는 \`empty\`에 \`photoLabel\`(팝오버의 [내 사진])과 \`busyLabel\`(스피너의 스크린 리더 이름)을 함께 넘긴다
- 빈 캔버스 동안 여는 모달(이모지 넣기 등)은 이 틀 밖에 둔다. 틀 안에 두면 캔버스 영역과 함께 숨거나 키보드에 가린다

**캔버스는 EditCanvas로 감싼다**
- 캔버스마다 테두리·모서리를 따로 그리지 않는다
- **캔버스는 클수록 좋다.** 본문에서 남는 공간만큼 가장 크게 표시되되 넓은 PC 화면에서 지나치게 커지지 않게 상한이 있다(\`--edit-canvas-max-w\`·\`--edit-canvas-max-h\`)
- 캔버스 위 안내(\`hint\`)·캔버스 아래 한 줄(\`below\`)·FAB 중 하나라도 있으면 캔버스 위아래를 넉넉히 비워 안내·버튼이 캔버스를 덮지 않는다. 모두 없으면 조금만 비워 캔버스를 키운다
- \`ratio\`(폭 / 높이)를 주면 그 안에서 그 비율로 가장 크게 표시된다. 캔버스 안 이미지의 실제 px는 캔버스를 재서(getBoundingClientRect) 쓴다
- 캔버스 밖을 눌러도 받아야 하면(캔버스에서 삐져나간 말풍선 드래그) \`stageRef\`로 스테이지에 직접 건다
- 배경 없이 이미지만 남는 편집(누끼 이미지에 얼굴 달기)은 \`transparent\`로 캔버스 배경에 체크무늬를 깐다. 캔버스 밖 미리보기에 같은 무늬를 깔 때는 \`checkerClass\`
- 기본은 캔버스 밖으로 나간 것을 잘라 낸다. 크롭 핸들처럼 캔버스 가장자리에 걸쳐 그리는 것이 있으면 \`clip={false}\`로 두고 안쪽 이미지를 따로 자른다
- \`ref\`는 캔버스 요소(div)에 붙는다. 포인터 좌표를 캔버스 기준으로 잴 때 쓴다

**그 밖의 prop**
- 위에 없는 prop(\`id\`·\`aria-label\` 등)은 창(dialog)에 붙는다
        `,
      },
    },
  },
};

function Board({ ratio = 1, children }) {
  return (
    <EditCanvas ratio={ratio} style={{
      background: 'var(--color-bg-default)', display: 'grid', placeItems: 'center',
      color: 'var(--color-text-tertiary)',
    }}>{children}</EditCanvas>
  );
}

function Demo({ open: initial = false, ...frame }) {
  const [open, setOpen] = useState(initial);
  return (
    <>
      <Button onClick={() => setOpen(true)}>편집 열기</Button>
      <EditFrame isOpen={open} onCancel={() => setOpen(false)} onDone={() => setOpen(false)} aria-label="편집" {...frame} />
    </>
  );
}

export const Bubble = {
  name: '말풍선 편집',
  render: () => (
    <Demo
      hint="필요없는 공간은 잘라내요✂️"
      fabEnd={<EditFab icon="RotateCcw" label="초기화" />}
      footer={(
        <div style={{ display: 'flex', justifyContent: 'center', gap: 2 }}>
          <ToolButton icon="Image" label="내 사진" />
          <ToolButton icon="Layers" label="말풍선" />
          <ToolButton icon="Plus" label="이모지" />
          <ToolButton icon="Settings" label="크기 가이드" />
        </div>
      )}
    >
      <Board>판</Board>
    </Demo>
  ),
};

export const Slot = {
  name: '타일 이미지 크기 정하기 (footer 없음)',
  render: () => (
    <Demo hint="사진을 조절해요." fabStart={<EditFab icon="Eraser" label="배경 지우기" />}>
      <Board ratio={9 / 14}>판</Board>
    </Demo>
  ),
};

export const Meme = {
  name: '짤 만들기 (footer 두 행)',
  render: () => (
    <Demo
      fabStart={<EditFab icon="Download" label="기기에 저장" />}
      footer={(
        <>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 'var(--spacing-1)' }}>
            <Chip selected>말풍선</Chip><Chip>자막</Chip><Chip>표현</Chip>
          </div>
          <div style={{ height: 56, display: 'grid', placeItems: 'center', color: 'var(--color-text-tertiary)' }}>말풍선 목록</div>
        </>
      )}
    >
      <Board>판</Board>
    </Demo>
  ),
};

export const 빈캔버스 = {
  name: '빈 캔버스',
  render: () => (
    <EditFrame isOpen title="글자 넣기" onCancel={() => {}} onDone={() => {}}
      empty={{ title: '글자 넣기', onPick: () => {} }}
      footer={<p className="text-body-sm" style={{ margin: 0 }}>도구 줄</p>} />
  ),
};

export const 빈캔버스두길 = {
  name: '빈 캔버스 두 길',
  render: () => (
    <EditFrame isOpen title="음식 짤" onCancel={() => {}} onDone={() => {}}
      empty={{ title: '음식 짤', onPick: () => {}, alt: { title: '또는 표정 넣기 :3', onClick: () => {} } }}
      footer={<p className="text-body-sm" style={{ margin: 0 }}>바탕 줄</p>} />
  ),
};

export const 빈캔버스기다림 = {
  name: '빈 캔버스 기다리는 중',
  render: () => (
    <EditFrame isOpen title="음식 짤" onCancel={() => {}} onDone={() => {}}
      empty={{ title: '음식 짤', onPick: () => {}, alt: { title: '또는 표정 넣기 :3', onClick: () => {}, busy: true } }}
      footer={<p className="text-body-sm" style={{ margin: 0 }}>바탕 줄</p>} />
  ),
};

export const FootHeight = {
  name: 'footer 높이가 바뀔 때',
  render: () => {
    const [tab, setTab] = useState('short');
    const rows = tab === 'short' ? 1 : 4;
    return (
      <Demo open footer={(
        <>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 'var(--spacing-1)' }}>
            <Chip selected={tab === 'short'} onClick={() => setTab('short')}>한 줄</Chip>
            <Chip selected={tab === 'tall'} onClick={() => setTab('tall')}>네 줄</Chip>
          </div>
          {Array.from({ length: rows }, (_, i) => (
            <div key={i} style={{ height: 40, display: 'grid', placeItems: 'center', color: 'var(--color-text-tertiary)' }}>줄 {i + 1}</div>
          ))}
        </>
      )}>
        <Board>판</Board>
      </Demo>
    );
  },
};

export const Below = {
  name: '캔버스 아래 한 줄 (찌그러진 얼굴의 시선 집중)',
  render: () => {
    const [on, setOn] = useState(false);
    return (
      <Demo below={<Switch checked={on} onChange={setOn}>시선 집중</Switch>} footer={<div style={{ height: 32, display: 'grid', placeItems: 'center', color: 'var(--color-text-tertiary)' }}>세기 밀대</div>}>
        <Board ratio={3 / 4}>판</Board>
      </Demo>
    );
  },
};
