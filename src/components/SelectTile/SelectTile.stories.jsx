import { useState } from 'react';
import SelectTile, { tileFillClass, tileCoverClass } from './SelectTile';

/* 정사각이 아닌 사진 견본. 가장자리가 잘리는 것을 보인다 */
const PHOTO = (sky, hill) => 'data:image/svg+xml;utf8,' + encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="120" height="80"><rect width="120" height="80" fill="${sky}"/><circle cx="88" cy="24" r="12" fill="#fff4c2"/><path d="M0 80 L0 52 Q30 30 60 50 T120 44 L120 80 Z" fill="${hill}"/></svg>`
);

const BUBBLE = 'data:image/svg+xml;utf8,' + encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80"><ellipse cx="40" cy="38" rx="34" ry="26" fill="#bfe6ff" stroke="#6cb6e8" stroke-width="4"/></svg>`
);

export default {
  title: 'Components/SelectTile',
  component: SelectTile,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
선택 타일. 편집 화면 하단 영역에서 **여럿 중 하나를 선택하는 타일**이다. 색은 타일 자체를 채우고, 그 밖에는 아이콘이나 이미지 미리보기를 담는다.

작은 단위로 만들어 조합한다. 타일 → 행(컨테이너, \`SelectRow\`) → 팔레트(색 타일을 채운 행, \`ColorPalette\`).

**규칙**
- 크기는 \`md\`·\`sm\` 둘이다
- 터치 영역은 보이는 타일 크기 그대로다
- \`showLabel\`이면 타일 아래에 레이블이 표시된다. 레이블까지 터치 영역이다
- 누를 때마다 캔버스에 하나씩 추가되는 행(파츠 넣기)도 같은 타일을 쓰되 선택 상태(\`selected\`)를 켜지 않는다
- \`onClick\` 등 나머지 prop은 \`<button>\`에 전달된다

**담는 것**
- 색: \`fill\`로 타일 자체를 채운다. 타일 안에 원형 색 스와치를 따로 두지 않는다
- 색 직접 고르기: \`fill="rainbow"\`. 색을 선택해도 무지개 그대로 두고, 선택 상태는 \`selected\`로만 표시한다
- 투명: \`fill="transparent"\`(체크무늬). 배경 선택처럼 "아무 색도 안 깐다"를 선택할 때. 색 행(\`ColorPalette\`)에서는 \`leading\` 타일로 맨 앞에 배치한다
- 사진, 타일 끝까지 채워 그린 미리보기(패턴 예시, 효과 미리보기): \`<img className={tileCoverClass}>\`. 타일을 꽉 채우고, 정사각이 아니면 가장자리가 잘린다
- 가장자리가 투명한 이미지(스티커, 말풍선 모양): \`<img className={tileFillClass}>\`. 잘리지 않고 다 보이게 담는다
        `,
      },
    },
  },
  argTypes: {
    size: { control: 'radio', options: ['md', 'sm'] },
    selected: { control: 'boolean' },
    showLabel: { control: 'boolean' },
    label: { control: 'text', description: '스크린 리더용 이름(`aria-label`). `showLabel`이면 타일 아래 레이블로 표시한다' },
  },
};

export const Color = {
  name: '색',
  args: { label: '하늘', selected: false, size: 'md', fill: '#dcefff' },
};

export const Rainbow = {
  name: '색 직접 고르기',
  render: () => (
    <div style={{ display: 'flex', gap: 'var(--spacing-2)' }}>
      <SelectTile label="색 직접 고르기" fill="rainbow" />
      <SelectTile label="색 직접 고르기" selected fill="rainbow" />
      <SelectTile label="색 직접 고르기" selected fill="#7c5cff" />
      <SelectTile label="색 직접 고르기" size="sm" fill="rainbow" />
    </div>
  ),
};

export const Picture = {
  name: '이미지 미리보기',
  render: () => {
    const [on, setOn] = useState(0);
    return (
      <div style={{ display: 'flex', gap: 'var(--spacing-2)' }}>
        {[0, 1, 2].map((i) => (
          <SelectTile key={i} label={'말풍선 ' + (i + 1)} selected={on === i} onClick={() => setOn(i)}>
            <img className={tileFillClass} src={BUBBLE} alt="" />
          </SelectTile>
        ))}
      </div>
    );
  },
};

export const Photo = {
  name: '사진',
  render: () => {
    const [on, setOn] = useState(0);
    const photos = [['#9fd3f5', '#5fae6b'], ['#ffc9a8', '#c46a4a'], ['#2b3a67', '#14213d']];
    return (
      <div style={{ display: 'flex', gap: 'var(--spacing-2)', alignItems: 'center' }}>
        {photos.map(([a, b], i) => (
          <SelectTile key={i} label={'사진 ' + (i + 1)} selected={on === i} onClick={() => setOn(i)}>
            <img className={tileCoverClass} src={PHOTO(a, b)} alt="" />
          </SelectTile>
        ))}
        <SelectTile size="sm" label="사진 작게" selected={on === 3} onClick={() => setOn(3)}>
          <img className={tileCoverClass} src={PHOTO('#ebe3ff', '#7c5cff')} alt="" />
        </SelectTile>
        <SelectTile label="색" fill="#dcefff" selected={on === 4} onClick={() => setOn(4)} />
      </div>
    );
  },
};

export const Labeled = {
  name: '레이블 표시',
  render: () => (
    <div style={{ display: 'flex', gap: 'var(--spacing-2)' }}>
      <SelectTile label="하양" showLabel selected fill="#ffffff" />
      <SelectTile label="검정" showLabel fill="#1f1f1f" />
    </div>
  ),
};

export const Filled = {
  name: '타일을 색으로 채우기',
  render: () => {
    const [on, setOn] = useState(0);
    return (
      <div style={{ display: 'flex', gap: 'var(--spacing-2)' }}>
        {['#8cd0e6', '#ffffff', '#ebe3ff'].map((c, i) => (
          <SelectTile key={c} size="sm" label={'패턴색 ' + (i + 1)} fill={c} selected={on === i} onClick={() => setOn(i)} />
        ))}
        <SelectTile size="sm" label="색 직접 고르기" fill="rainbow" selected={on === 3} onClick={() => setOn(3)} />
      </div>
    );
  },
};

export const Transparent = {
  name: '투명',
  render: () => (
    <div style={{ display: 'flex', gap: 'var(--spacing-2)' }}>
      <SelectTile label="바탕 투명" fill="transparent" />
      <SelectTile label="바탕 투명" fill="transparent" selected />
      <SelectTile label="바탕 투명" size="sm" fill="transparent" />
    </div>
  ),
};
