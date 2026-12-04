import { useState } from 'react';
import SelectRow from './SelectRow';
import SelectTile from '../SelectTile/SelectTile';
import Icon from '../Icon/Icon';

const COLORS = ['#ffffff', '#1f1f1f', '#fde2ea', '#ffe8d4', '#fff3c4', '#e2f5dc', '#dcefff', '#ebe3ff', '#ffd6d6', '#d6fff4', '#f3d6ff', '#fff'];

export default {
  title: 'Components/SelectRow',
  component: SelectRow,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
선택 행. 선택 타일(\`SelectTile\`) 여럿을 한 행으로 담는 컨테이너다. 무엇을 선택하는 행인지는 상관없다(색, 이미지, 말풍선 모양 등).
색만 선택하는 행은 색 타일을 채운 \`ColorPalette\`를 쓴다.

**규칙**
- 넘치면 가로 스크롤한다. 줄바꿈하지 않는다(아래 \`columns\` 그리드는 예외)
- \`leading\`을 주면 그 타일은 맨 앞에 고정되고 나머지만 스크롤된다(프로필 사진의 [사진] 타일)
- 행이 양 끝 여백을 자체로 갖는다. 부모 컨테이너가 좌우 여백을 또 주지 않는다. 좌우 여백이 있는 곳(편집 화면 하단 고정 영역)에서는 행이 끝까지 닿게 그 여백을 상쇄한다
- 정렬은 왼쪽부터가 기본이다. \`align="center"\`면 공간이 남을 때 가운데 정렬하고 넘치면 왼쪽부터 스크롤한다.
  타일 수가 적어 한 행에 다 들어가는 바(말풍선 색)에 쓴다. 타일이 많아 늘 넘치는 목록은 왼쪽 정렬한다
- 편집 화면에서 캔버스 위로 떠오르는 바 안에 둘 때는 바가 위아래 여백을 준다(EditFrame "캔버스 위로 떠오르는 바")
- 행을 담는 바를 \`pointer-events: none\`으로 숨겼다 \`auto\`로 여는 식으로 쓰지 않는다. 아이폰에서 탭은 되고 스와이프 스크롤만 안 된다. 숨길 때는 \`hidden\`·\`display\`로 숨긴다
- 끝 여백을 padding으로 주지 않는다. 아이폰에서 조금만 넘칠 때 마지막 타일이 잘린 채 스크롤되지 않는다. 부품은 빈 스페이서 요소로 준다

**그리드(\`columns\`)**
- \`columns\`(한 행의 열 수)를 주면 스크롤하지 않고 그 열 수의 그리드로 쌓는다. 타일은 행 너비를 꽉 채우게 늘어난 정사각형이다
- 타일 수가 열 수보다 적어도 타일 너비는 같고, 남는 셀은 빈다
- \`leading\`도 그리드의 첫 셀이 된다(맨 앞에 고정되지 않고 함께 쌓인다)
- 선택지가 많은 편집 화면 하단 고정 영역에 쓴다. 하단 고정 영역 본문(\`EditTrayBody\`) 최대 높이 안에서 세로 스크롤한다. 폰 폭에서는 한 행 7열
- 타일 안 이미지는 타일이 커지는 만큼 따라 커지게 둔다(사진은 \`tileCoverClass\`, 투명 이미지는 \`tileFillClass\`, 또는 타일을 채우는 크기)
        `,
      },
    },
  },
};

export const Default = {
  name: '넘치면 가로 스크롤',
  render: () => {
    const [on, setOn] = useState(0);
    return (
      <div style={{ width: 320, border: '1px dashed var(--color-border-default)', padding: 'var(--spacing-2) 0' }}>
        <SelectRow label="색">
          {COLORS.map((c, i) => (
            <SelectTile key={i} label={'색 ' + (i + 1)} selected={on === i} fill={c} onClick={() => setOn(i)} />
          ))}
        </SelectRow>
      </div>
    );
  },
};

export const Leading = {
  name: '맨 앞 고정 타일(leading)',
  render: () => (
    <div style={{ width: 320, border: '1px dashed var(--color-border-default)', padding: 'var(--spacing-2) 0' }}>
      <SelectRow label="사진" leading={<SelectTile label="사진 올리기"><Icon name="ImagePlus" size={20} /></SelectTile>}>
        {COLORS.map((c, i) => <SelectTile key={i} label={'색 ' + (i + 1)} fill={c} />)}
      </SelectRow>
    </div>
  ),
};

export const Center = {
  name: '가운데 정렬(align center)',
  render: () => (
    <div style={{ display: 'grid', gap: 'var(--spacing-3)' }}>
      {[480, 320].map((w) => (
        <div key={w} style={{ width: w, border: '1px dashed var(--color-border-default)', padding: 'var(--spacing-2) 0' }}>
          <SelectRow label="색" align="center">
            {COLORS.slice(0, 9).map((c, i) => <SelectTile key={i} label={'색 ' + (i + 1)} selected={i === 0} fill={c} />)}
          </SelectRow>
        </div>
      ))}
    </div>
  ),
};

const PARTS = Array.from({ length: 23 }, (_, i) => i);
export const Grid = {
  name: '그리드 (columns 7)',
  render: () => (
    <div style={{ width: 375, border: '1px dashed var(--color-border-default)', padding: 'var(--spacing-2) 0' }}>
      <SelectRow label="파츠" columns={7}
        leading={<SelectTile label="사진 추가"><Icon name="ImagePlus" size="sm" /></SelectTile>}>
        {PARTS.map((i) => <SelectTile key={i} label={'파츠 ' + (i + 1)} fill={COLORS[i % COLORS.length]} />)}
      </SelectRow>
    </div>
  ),
};
