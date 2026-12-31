import { useRef, useState } from 'react';
import CropBox from './CropBox';
import EditCanvas from '../EditCanvas/EditCanvas';

export default {
  title: 'Components/CropBox',
  component: CropBox,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
캔버스 위 자르기 상자. 캔버스에 올린 이미지에서 쓸 영역만 남길 때 쓴다. 정해진 캔버스 크기에 맞춰 넣는 사용처(ObjectBox)와 달리, 안 쓰는 영역을 걷어 내는 사용처가 쓴다.
EditFrame 안 EditCanvas 위에 겹쳐 표시한다. 아래 예시는 변을 드래그해 볼 수 있다.

**동작**
- 상자 밖(캔버스 안)은 스크림으로 어둡게 한다. 상자 밖에 캔버스가 함께 그리는 것(미리보기용 짝 이미지 등)도 스크림 아래다
- 네 변 가운데 핸들은 변 바깥에 붙어 이미지 끝을 가리지 않는다. 캔버스 끝에 붙은 변의 핸들은 캔버스 밖으로 나온다
- 핸들은 표시일 뿐이다. 히트 영역은 사용처가 정한다(작은 바를 겨누지 않게 변 전체 근처를 잡게 한다)

**툴바**
- ObjectBox 툴바와 같다(\`actions\`, \`onAction\`, \`barSide\`). 사용처마다 넣을 것만 넣고, 넣을 것이 없으면 표시하지 않는다
- 툴바의 스크린 리더 이름은 \`barLabel\`(기본 '자르기')로 바꾼다
- 상자 아래에 뜨고, \`stage\` 아래 끝에 안 들어가면 위, 위에도 안 들어가면 \`stage\` 맨 위에 뜬다. 드래그하는 동안(\`dragging\`) 숨는다

**쓰는 법**
- \`<CropBox canvas={canvas} stage={stage} frame={캔버스 너비 단위} box={{ x, y, w, h }} dragging={드래그 중} />\`. \`box\`는 캔버스 단위, x·y가 왼쪽 위다. \`box\`가 없으면 아무것도 안 그린다
- \`frame\`이 없으면 \`box\`를 화면 px로 본다. \`stage\`(EditFrame \`stageRef\`)가 없으면 툴바 위치의 기준은 부모 컨테이너다
- \`handles={false}\`면 핸들을 그리지 않는다
- 스크림은 \`canvas\` 요소의 border-radius를 따른다. \`canvas\`로 캔버스 안 요소를 넘기면 \`radius\`(CSS 값)를 준다
- \`CropBox\`는 EditCanvas의 **형제**로 둔다(캔버스 안에 두면 캔버스가 잘라 캔버스 밖 핸들·툴바가 안 보인다)
- 상자 밖 이미지를 숨기는 것(실제로 잘려 나갈 곳을 안 보이게)은 사용처가 캔버스를 그릴 때 한다. 스크림은 어둡게만 한다
- 변 드래그 계산은 사용처가 한다. 포인터 이벤트는 상자에 닿지 않고 아래 캔버스가 받는다(\`pointer-events: none\`, 툴바만 받는다)
        `,
      },
    },
  },
};

const FRAME = 340;
const MIN = 40;
const HIT = 24; /* 변 히트 영역(캔버스 단위) */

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

function Demo({ initial, actions = [] }) {
  const [canvas, setCanvas] = useState(null);
  const [stage, setStage] = useState(null);
  const [box, setBox] = useState(initial);
  const [dragging, setDragging] = useState(false);
  const [said, setSaid] = useState('');
  const drag = useRef(null);

  const toPt = (e) => {
    const r = canvas.getBoundingClientRect();
    return { x: (e.clientX - r.left) * FRAME / r.width, y: (e.clientY - r.top) * FRAME / r.height };
  };
  const down = (e) => {
    const p = toPt(e), b = box;
    const d = [['l', Math.abs(p.x - b.x)], ['r', Math.abs(p.x - (b.x + b.w))], ['t', Math.abs(p.y - b.y)], ['b', Math.abs(p.y - (b.y + b.h))]]
      .sort((a, c) => a[1] - c[1])[0];
    if (d[1] > HIT) return;
    drag.current = { side: d[0], p, b };
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
  };
  const move = (e) => {
    const s = drag.current; if (!s) return;
    const p = toPt(e), dx = p.x - s.p.x, dy = p.y - s.p.y, b = s.b;
    let { x, y, w, h } = b;
    if (s.side === 'l') { x = Math.min(Math.max(0, b.x + dx), b.x + b.w - MIN); w = b.x + b.w - x; }
    if (s.side === 'r') w = Math.min(Math.max(MIN, b.w + dx), FRAME - b.x);
    if (s.side === 't') { y = Math.min(Math.max(0, b.y + dy), b.y + b.h - MIN); h = b.y + b.h - y; }
    if (s.side === 'b') h = Math.min(Math.max(MIN, b.h + dy), FRAME - b.y);
    setBox({ x, y, w, h });
  };
  const up = () => { drag.current = null; setDragging(false); };

  return (
    <div>
      <Stage setStage={setStage}>
        <EditCanvas ref={setCanvas} ratio={1} style={{ background: 'var(--color-bg-default)', width: 280, touchAction: 'none' }}>
          <div onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}
            style={{ position: 'absolute', inset: 0 }}>
            <div style={{
              position: 'absolute', left: '20%', top: '25%', width: '60%', height: '50%',
              background: '#f6c344', borderRadius: 'var(--radius-lg)', /* @token-ok 예시 이미지 색(콘텐츠) */
            }} />
          </div>
        </EditCanvas>
        <CropBox canvas={canvas} stage={stage} frame={FRAME} box={box} dragging={dragging}
          actions={actions} onAction={(id) => setSaid(id)} />
      </Stage>
      {actions.length > 0 && <p className="text-body-sm">누른 버튼: {said || '없음'}</p>}
    </div>
  );
}

export const Basic = { render: () => <Demo initial={{ x: 60, y: 80, w: 220, h: 180 }} /> };

export const EdgeOfBoard = { render: () => <Demo initial={{ x: 0, y: 0, w: 340, h: 340 }} /> };

export const WithToolbar = {
  render: () => <Demo initial={{ x: 60, y: 60, w: 220, h: 160 }}
    actions={[{ id: 'erase', icon: 'eraser', label: '배경 지우기' }, { id: 'flip', icon: 'flip', label: '좌우 반전' }]} />,
};
