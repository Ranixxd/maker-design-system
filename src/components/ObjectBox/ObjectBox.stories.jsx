import { useRef, useState } from 'react';
import ObjectBox from './ObjectBox';
import useObjectDrag from './useObjectDrag';
import { boxHit } from './objectGeometry';
import EditCanvas from '../EditCanvas/EditCanvas';

export default {
  title: 'Components/ObjectBox',
  component: ObjectBox,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
캔버스 위 개체의 선택 박스와 툴바, 그리고 드래그 계산(\`useObjectDrag\`). 캔버스 위에서 이미지·텍스트를 옮기고 키우고 돌리는 편집 캔버스는 모두 이것을 쓴다.
EditFrame 안 EditCanvas 위에 겹쳐 표시한다. 아래 예시는 모두 눌러 볼 수 있다.

**선택 박스: 돌고 뒤집혀도 되는 일만 한다.** 개체를 돌리거나 뒤집으면 선택 박스도 함께 돈다.
- 네 모서리 핸들 = 크기. 맞은편 모서리를 고정한 채 키우고 줄인다(돌아간 채로도)
- 위쪽 가운데 대 끝 핸들 = 회전. 0·90·180·270도 근처에서 스냅된다
- 선택 박스 안을 드래그하면 이동. 중심이 캔버스 가운데 근처면 스냅되고 그 축에 점선이 캔버스를 가로지른다
- 핸들의 터치 영역은 보이는 핸들보다 넓다. 처음 닿은 곳이 터치 영역 안이면 핸들, 아니면 개체·스테이지다
- 두 손가락으로 키우고, 돌릴 수 있는 개체면 함께 돌린다. 하나를 떼면 남은 손가락으로 이어 옮긴다
- 최소 크기가 있다

**캔버스 밖**
- 캔버스보다 큰 개체는 선택 박스와 핸들이 캔버스 밖으로 그대로 나온다. 이미지는 캔버스 안만 보인다(캔버스가 자른다)
- 캔버스 밖 스테이지를 드래그해도 개체가 옮겨진다(캔버스 밖에 걸친 곳을 잡아도, 두 번째 손가락도). 빈 스테이지를 누르면 선택을 해제한다
- 핸들이 캔버스 밖으로 나가도 캔버스 안으로 당겨 두지 않는다. 스테이지 밖으로 나간 핸들 대신 캔버스 밖에 걸친 곳을 드래그하거나 두 손가락을 쓴다

**툴바: 돌면 헷갈리는 일은 선택 박스에서 떼어 회전하지 않는 툴바로 둔다**
- 못 쓰는 버튼은 비활성으로 흐리게 둔다
- 순서는 **수정 · 지우개 · 복사 · 순서 · 좌우 반전 · 삭제**. 캔버스마다 넣을 것만 넣고, 넣을 것이 없으면 표시하지 않는다
- 순서 버튼 하나가 두 일을 한다: 맨 앞이 아니면 [맨 앞으로](\`layerUp\`), 맨 앞이면 [맨 뒤로](\`layerDown\`)
- 툴바의 스크린 리더 이름은 \`barLabel\`(기본 '고른 개체')로 바꾼다
- 위치: 선택 박스(회전 핸들까지) **아래**. 스테이지 안에 안 들어가면 **위**, 위에도 안 들어가면 **스테이지 맨 위**. 가로는 선택 박스 가운데, 스테이지 양끝에서 멈춘다
- \`barSide="above"\`면 **위**부터 본다(위 → 아래 → 스테이지 맨 위). 캔버스 아래 끝에 고정해 회전 핸들이 없는 개체에 쓴다. 아래에 두면 EditFrame \`footer\`의 바와 겹친다
- 드래그하는 동안(이동·크기·회전·두 손가락) 숨고, 손을 떼면 다시 표시된다

**어느 버튼을 넣나 (캔버스를 설계할 때 정한다)**

| 버튼 | 넣는다 | 넣지 않는다 |
|---|---|---|
| 수정(\`edit\`, 연필) | 넣을 때 고른 값(텍스트, 색 등)을 다시 고칠 수 있는 개체. 넣던 모달을 지금 값으로 다시 연다(짤 텍스트) | 넣은 뒤 고칠 값이 없는 이미지 |
| 지우개 | 개체(덩어리) 단위로 다루는 이미지 | 배경류. 이미 누끼가 따진 이미지(말풍선 샘플, 프사 파츠 같은 제공 이미지), 이미 배경을 지운 개체 |
| 순서 | 개체를 둘 이상 불러올 수 있는 캔버스 | 하나만 다루는 캔버스 |
| 복사 | 같은 개체를 여럿 두는 캔버스(프사 파츠). 크기·기울기·반전은 그대로, 위치는 오른쪽 아래로 비키고(캔버스가 정한다) 원본 바로 위 레이어에 놓고 복사본을 선택한다 | 개체가 하나뿐인 캔버스 |
| 좌우 반전 | 개체를 다루는 캔버스 | 배경류. 뒤집을 까닭이 없는 캔버스 |
| 삭제 | 거의 모든 캔버스 | 그 개체가 곧 캔버스의 목적이라 지우면 할 일이 없어지는 캔버스(타일 이미지 첨부, 무늬 이미지, 사진 맞추기) |

- 일부러 위치를 고정한 개체는 핸들을 표시하지 않는다(\`can.handles: false\`). 선택 박스 선과 툴바만 표시된다
- 크기·위치가 결과에 안 들어가는 개체(무늬 이미지, 말풍선 장식)는 회전 핸들만 표시한다(\`can: { move: false, resize: false }\`). 눌러도 아무 일 없는 핸들을 두지 않는다
- 배경류는 크기·이동만(\`can.rotate: false\`), 툴바 없음
- 선택 박스가 크기에 비례하지 않는 개체(냉장고 표정)는 \`can.anchor: 'center'\`로 가운데를 고정한다

**쓰는 법**
- React 캔버스: \`const drag = useObjectDrag(board, { canvas, stage, frame })\` → \`<ObjectBox {...drag} obj={...} can={...} actions={...} onAction={...} />\`. \`canvas\`·\`stage\`는 EditCanvas와 EditFrame \`stageRef\`로 받은 요소(ref 콜백 state)다
- \`ObjectBox\`는 EditCanvas의 **형제**로 둔다(EditFrame children에 캔버스와 나란히). 캔버스 안에 두면 캔버스가 잘라 캔버스 밖 선택 박스가 안 보인다
- \`<canvas>\`에 직접 그리는 캔버스는 \`createObjectDrag(board, [stage])\`를 부르고, 그릴 때마다 \`dragging()\`·\`guide()\`를 ObjectBox에 넘긴다
- \`frame\`은 캔버스 너비가 캔버스 좌표 단위로 얼마인가다(340, 1, 1080 등 캔버스마다 다르다). 화면 기준 값은 부품이 \`unit\`을 곱해 맞춘다. 캔버스 좌표에 축소 배율이 섞이면 board에 \`toPt\`·\`unit\`을 직접 준다
- 어느 개체를 눌렀나는 이미지 요소가 아니라 좌표로 판정한다(\`boxHit\`). 캔버스가 캔버스 밖을 자르면 이미지 요소는 캔버스 밖에 걸친 곳에서 눌리지 않는다
- 휠로 키우기는 부품 밖, 캔버스마다 둔다

**ObjectBox prop**
- \`obj\`는 \`{ x, y, w, h, rot }\`(캔버스 좌표 단위, x·y가 중심)다. 없으면 선택 박스 없이 가운데 점선만 표시한다
- \`can\`은 board의 \`can(key)\`와 같은 값을 넘긴다. 막을 것만 적는다(기본은 \`move\`·\`resize\`·\`rotate\`·\`handles\` 모두 true, \`anchor: 'corner'\`)
- \`actions\`는 \`[{ id, icon, label, disabled }]\`. \`icon\`은 \`edit\`·\`eraser\`·\`copy\`·\`layerUp\`·\`layerDown\`·\`flip\`·\`trash\` 중 하나다. 누르면 \`onAction(id)\`
- \`stage\`가 없으면 ObjectBox의 offsetParent를 스테이지로 본다
- 선택 박스가 스테이지 밖으로 나가면 툴바 위치는 스테이지 안에 보이는 부분을 기준으로 잡는다

**board** (\`useObjectDrag\`·\`createObjectDrag\`에 넘긴다)
- \`toPt(e)\` → 캔버스 좌표, \`unit()\` → 화면 1px이 캔버스 좌표로 얼마인가
- \`hit(p)\` → 누른 개체의 key(없으면 null), \`selected()\` → 선택된 key, \`select(key)\` → 선택(null이면 해제)
- \`get(key)\` → \`{ x, y, w, h, rot }\`, \`can(key)\` → \`can\` 값(없으면 모두 허용)
- \`begin(key)\` → 드래그 시작 값. 형식은 사용처가 정하고 \`scale\`의 \`start\`로 그대로 돌아온다
- \`place(key, x, y)\`, \`turn(key, rot)\`, \`scale(key, k, start)\`(\`start\` 대비 k배). \`scale\`은 실제로 적용한 배율을 돌려준다(제한에 막혔으면 그만큼)
- \`center()\` → 스냅할 캔버스 가운데(없으면 스냅하지 않는다), \`anyMove\` → 개체가 하나뿐이라 어디를 눌러도 그 개체를 옮긴다
- \`minSize\` → 최소 변(화면 px), \`enabled()\` → 지금 드래그를 받을지, \`changed()\` → 다시 그리라는 신호
- \`board\`는 렌더마다 새로 넘겨도 된다. 늘 마지막 것을 읽는다
- \`useObjectDrag\` 옵션: \`frame\`이 없으면 화면 px를 그대로 캔버스 좌표로 쓴다. \`enabled: false\`면 드래그를 받지 않는다
- \`boxHit(list, x, y, skip)\`: \`list\`는 아래 레이어부터 쌓인 순서다. 맨 위부터 찾아 처음 맞는 index를, 없으면 -1을 돌려준다
        `,
      },
    },
  },
};

const COLORS = ['#f6c344', '#7cc4f2', '#f29bb2']; /* @token-ok 예시 개체 색(콘텐츠) */

function Stage({ setStage, children }) {
  return (
    <div ref={setStage} style={{
      position: 'relative', height: 440, overflow: 'hidden', display: 'grid', placeItems: 'center',
      background: 'var(--color-bg-tertiary)', borderRadius: 'var(--radius-md)',
    }}>
      <div style={{ position: 'relative' }}>{children}</div>
    </div>
  );
}

const FRAME = 340;

function Demo({ initial, can, actions: actionsOf, anyMove = false, ratio = 1 }) {
  const [canvas, setCanvas] = useState(null);
  const [stage, setStage] = useState(null);
  const [items, setItems] = useState(initial);
  const [sel, setSel] = useState(initial.length === 1 ? 0 : null);
  const live = useRef();
  live.current = { items, sel };
  const H = FRAME / ratio;
  const canFor = (o) => (typeof can === 'function' ? can(o) : can);

  const upd = (i, f) => setItems((list) => list.map((o, j) => (j === i ? { ...o, ...f(o) } : o)));
  const drag = useObjectDrag({
    hit: (p) => { const i = boxHit(live.current.items, p.x, p.y); return i < 0 ? null : i; },
    selected: () => live.current.sel,
    select: (k) => setSel(k),
    get: (k) => live.current.items[k],
    can: (k) => canFor(live.current.items[k]),
    begin: (k) => ({ w: live.current.items[k].w, h: live.current.items[k].h }),
    place: (k, x, y) => upd(k, () => ({ x, y })),
    turn: (k, rot) => upd(k, () => ({ rot })),
    scale: (k, m, st) => { upd(k, () => ({ w: st.w * m, h: st.h * m })); return m; },
    center: () => ({ x: FRAME / 2, y: H / 2 }),
    anyMove,
  }, { canvas, stage, frame: FRAME });

  const onAction = (id) => {
    const i = sel;
    if (id === 'flip') upd(i, (o) => ({ flip: !o.flip }));
    if (id === 'copy') {
      setItems((l) => { const o = l[i]; return [...l.slice(0, i + 1), { ...o, id: o.id + '+', x: o.x + 16, y: o.y + 16 }, ...l.slice(i + 1)]; });
      setSel(i + 1);
    }
    if (id === 'trash') { setItems((l) => l.filter((_, j) => j !== i)); setSel(null); }
    if (id === 'layerUp' || id === 'layerDown') {
      setItems((l) => { const o = l[i], rest = l.filter((_, j) => j !== i); return id === 'layerUp' ? [...rest, o] : [o, ...rest]; });
      setSel(id === 'layerUp' ? items.length - 1 : 0);
    }
  };
  const it = sel != null ? items[sel] : null;
  const top = sel === items.length - 1;

  return (
    <Stage setStage={setStage}>
      <EditCanvas ref={setCanvas} ratio={ratio} style={{ background: 'var(--color-bg-default)', width: 280 }}>
        {items.map((o, i) => (
          <div key={o.id} style={{
            position: 'absolute', left: `${((o.x - o.w / 2) / FRAME) * 100}%`, top: `${((o.y - o.h / 2) / H) * 100}%`,
            width: `${(o.w / FRAME) * 100}%`, height: `${(o.h / H) * 100}%`,
            transform: `rotate(${o.rot || 0}rad) scaleX(${o.flip ? -1 : 1})`,
            background: COLORS[i % COLORS.length], borderRadius: 'var(--radius-md)',
            display: 'grid', placeItems: 'center', color: 'var(--color-text-default)',
          }} className="text-label-md">{o.label}</div>
        ))}
      </EditCanvas>
      <ObjectBox {...drag} obj={it} can={it ? canFor(it) : undefined} actions={it && actionsOf ? actionsOf(top, items.length) : []} onAction={onAction} />
    </Stage>
  );
}

const two = [
  { id: 'a', label: '사진', x: 120, y: 140, w: 120, h: 90, rot: 0 },
  { id: 'b', label: '말풍선', x: 220, y: 210, w: 110, h: 110, rot: 0.3 },
];

export const Composer = {
  name: '여러 개체 (이미지 만들기)',
  render: () => (
    <Demo
      initial={two}
      actions={(top, n) => [
        { id: 'eraser', icon: 'eraser', label: '배경 지우기' },
        { id: 'copy', icon: 'copy', label: '복사' },
        ...(n > 1 ? [top ? { id: 'layerDown', icon: 'layerDown', label: '맨 뒤로' } : { id: 'layerUp', icon: 'layerUp', label: '맨 앞으로' }] : []),
        { id: 'flip', icon: 'flip', label: '좌우 반전' },
        { id: 'trash', icon: 'trash', label: '삭제' },
      ]}
    />
  ),
};

export const TextKind = {
  name: '텍스트 개체 (짤 텍스트)',
  render: () => (
    <Demo
      initial={[{ id: 'a', label: '말풍선', x: 170, y: 140, w: 160, h: 100, rot: 0 }, { id: 'b', label: '자막', x: 170, y: 300, w: 340, h: 60, rot: 0 }]}
      actions={(top) => [
        { id: 'edit', icon: 'edit', label: '수정' },
        top ? { id: 'layerDown', icon: 'layerDown', label: '맨 뒤로' } : { id: 'layerUp', icon: 'layerUp', label: '맨 앞으로' },
        { id: 'flip', icon: 'flip', label: '좌우 반전' },
        { id: 'trash', icon: 'trash', label: '삭제' },
      ]}
    />
  ),
};

export const IconKind = {
  name: '개체 하나, 아이콘류 (타일 이미지)',
  render: () => (
    <Demo
      initial={[{ id: 'a', label: '아이콘', x: 170, y: 170, w: 160, h: 160, rot: 0 }]}
      anyMove
      actions={() => [{ id: 'eraser', icon: 'eraser', label: '배경 지우기' }, { id: 'flip', icon: 'flip', label: '좌우 반전' }]}
    />
  ),
};

export const Background = {
  name: '배경류: 크기·이동, 툴바 없음',
  render: () => (
    <Demo initial={[{ id: 'a', label: '배경 사진', x: 170, y: 220, w: 420, h: 520, rot: 0 }]} anyMove ratio={9 / 14} can={{ rotate: false }} />
  ),
};

export const TurnOnly = {
  name: '회전만 (무늬 이미지·말풍선 장식)',
  render: () => (
    <Demo
      initial={[{ id: 'a', label: '무늬', x: 170, y: 170, w: 180, h: 140, rot: 0 }]}
      anyMove
      can={{ move: false, resize: false }}
      actions={() => [{ id: 'eraser', icon: 'eraser', label: '배경 지우기' }, { id: 'flip', icon: 'flip', label: '좌우 반전' }]}
    />
  ),
};

export const Fixed = {
  name: '선만 (위치를 고정한 개체)',
  render: () => (
    <Demo
      initial={[{ id: 'a', label: '말풍선', x: 170, y: 140, w: 140, h: 120, rot: 0 }, { id: 'b', label: '자막', x: 170, y: 300, w: 340, h: 60, rot: 0 }]}
      can={(o) => (o.id === 'b' ? { move: false, resize: false, rotate: false, handles: false } : undefined)}
      actions={(top) => [
        top ? { id: 'layerDown', icon: 'layerDown', label: '맨 뒤로' } : { id: 'layerUp', icon: 'layerUp', label: '맨 앞으로' },
        { id: 'trash', icon: 'trash', label: '삭제' },
      ]}
    />
  ),
};
