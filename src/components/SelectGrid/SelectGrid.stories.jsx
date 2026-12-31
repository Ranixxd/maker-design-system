import { useState } from 'react';
import { SelectGrid, SelectGridItem } from './SelectGrid';

const FACES = ['(｡•̀ᴗ-)✧', '(づ｡◕‿‿◕｡)づ', 'ʕ•ᴥ•ʔ', '(ง •̀_•́)ง', '(⁄ ⁄•⁄ω⁄•⁄ ⁄)', '٩(◕‿◕｡)۶'];

export default {
  title: 'Components/SelectGrid',
  component: SelectGrid,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
선택 그리드. **시트 본문을 채우는 큰 셀**에서 여럿 중 하나를 고른다. 선택하면 시트가 닫히는 곳에 쓴다(냉장고 표정 고르기).

**규칙**
- \`SelectGrid\` 안에 \`SelectGridItem\`을 둔다. 한 행의 셀 수는 \`columns\`(기본 3)
- 이미지 미리보기를 담으면 \`ratio\`(너비 / 높이)로 셀 비율을 정한다
- \`SelectGrid\`의 \`label\`은 그룹 이름, \`SelectGridItem\`의 \`label\`은 셀 이름이다. 둘 다 스크린 리더가 읽으므로 꼭 준다
- 바깥 여백은 부모 컨테이너가 준다. 시트 본문(\`global-padding\`)이 좌우를 준다
- 분류가 있으면 시트 \`toolbar\`에 Chip 행을 두고 그리드를 교체한다
- **여러 개 고르기**: 선택 순서에 의미가 있으면 \`order\`(1부터)를 준다. 셀에 순서 번호가 표시된다. 하나를 선택 해제하면 뒤 번호가 하나씩 당겨진다(순서는 사용처가 계산한다). 스크린 리더가 읽는 이름에 "n번째"가 붙는다
- 순서가 붙은 셀 이름은 \`orderLabel={(label, order) => 완성된 이름}\`으로 바꾼다

**SelectTile과 가르는 법**: 캔버스 위에 겹쳐 표시되는 한 행짜리 바에서 고르면 SelectTile, 시트를 열어 넓게 펼쳐 고르면 SelectGrid다.
        `,
      },
    },
  },
};

export const Default = {
  name: '텍스트 셀',
  render: () => {
    const [v, setV] = useState(FACES[0]);
    return (
      <div style={{ width: 343 }}>
        <SelectGrid label="표정">
          {FACES.map((f) => (
            <SelectGridItem key={f} label={'표정 ' + f} selected={v === f} onClick={() => setV(f)}>{f}</SelectGridItem>
          ))}
        </SelectGrid>
      </div>
    );
  },
};

export const Ordered = {
  name: '다중 선택(순서 번호)',
  render: () => {
    const [picked, setPicked] = useState([FACES[2], FACES[0]]);
    const toggle = (f) => setPicked((p) => (p.includes(f) ? p.filter((x) => x !== f) : [...p, f]));
    return (
      <div style={{ width: 343 }}>
        <SelectGrid label="표정">
          {FACES.map((f) => {
            const i = picked.indexOf(f);
            return (
              <SelectGridItem key={f} label={'표정 ' + f} selected={i >= 0} order={i >= 0 ? i + 1 : undefined}
                onClick={() => toggle(f)}>{f}</SelectGridItem>
            );
          })}
        </SelectGrid>
      </div>
    );
  },
};
