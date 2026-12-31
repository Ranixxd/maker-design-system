import { useState } from 'react';
import Thumbnail from './Thumbnail';

const SAMPLE = 'data:image/svg+xml;utf8,' + encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120">
     <rect width="120" height="120" fill="#ffe08a"/>
     <circle cx="60" cy="52" r="26" fill="#8b5e00"/>
     <rect x="24" y="86" width="72" height="34" rx="17" fill="#8b5e00"/>
   </svg>`
);

export default {
  title: 'Components/Thumbnail',
  component: Thumbnail,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
이미지 슬롯. 업로드된 이미지 미리보기와 비어 있는 상태를 같은 영역에서 보여 준다.

- 빈 슬롯에 \`+\` 아이콘 같은 내용을 채워 넣지 않는다. 무엇을 넣는 슬롯인지는 슬롯 옆 레이블·힌트("400 × 400 권장")가 말한다.

**클릭 가능 여부**
- \`onClick\` 있음 — 이미지 불러오기 트리거. 버튼으로 동작한다(Tab 포커스, Enter/Space로 실행).
  - \`alt\`가 없으면 \`uploadLabel\`(기본 '이미지 불러오기')이 스크린 리더 이름이 된다
- \`onClick\` 없음 — 읽기 전용 미리보기. 읽기 전용이면 \`onClick\`을 넘기지 않는다.

**size**
- \`sm\` — 편집 패널의 목록 행. 한 행에 두 개(나인패치 쌍)가 들어가기도 한다.
- \`md\` — 내보내기 모달의 테마 아이콘처럼 단독으로 배치되는 곳.
        `,
      },
    },
  },
  argTypes: {
    size: { control: 'radio', options: ['sm', 'md'] },
    src: { control: 'text' },
    onClick: { control: false },
  },
};

export const Empty = {
  name: '빈 상태',
  args: { size: 'sm' },
};

export const Filled = {
  name: '이미지 있음',
  args: { size: 'sm', src: SAMPLE, alt: '샘플 이미지' },
};

function InteractionDemo() {
  const [src, setSrc] = useState(null);
  const caption = { color: 'var(--color-text-tertiary)' };
  const col = { display: 'flex', flexDirection: 'column', gap: 'var(--spacing-2)' };
  return (
    <div style={{ display: 'flex', gap: 'var(--spacing-6)' }}>
      <div style={col}>
        <Thumbnail size="md" src={src} alt="테마 아이콘" onClick={() => setSrc(src ? null : SAMPLE)} />
        <div>
          <div className="text-label-xs">onClick 있음</div>
          <div className="text-label-xs" style={caption}>눌러보세요 · Tab 포커스 가능</div>
        </div>
      </div>
      <div style={col}>
        <Thumbnail size="md" src={SAMPLE} alt="적용된 배경" />
        <div>
          <div className="text-label-xs">onClick 없음</div>
          <div className="text-label-xs" style={caption}>읽기 전용 미리보기</div>
        </div>
      </div>
    </div>
  );
}

export const Interaction = {
  name: '클릭 가능 vs 읽기 전용',
  parameters: { controls: { disable: true } },
  render: () => <InteractionDemo />,
};

export const Sizes = {
  name: '사이즈 비교',
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 'var(--spacing-4)' }}>
      {['sm', 'md'].map((size) => (
        <div key={size} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 'var(--spacing-2)' }}>
          <Thumbnail size={size} src={SAMPLE} alt="샘플" />
          <span className="text-label-xs" style={{ color: 'var(--color-text-tertiary)' }}>
            {size} — {size === 'sm' ? '44px' : '60px'}
          </span>
        </div>
      ))}
    </div>
  ),
};

export const PairRow = {
  name: '쌍 배치 예시 — 편집 패널 행',
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-3)', maxWidth: 360 }}>
      <div style={{ display: 'flex', gap: 'var(--spacing-2)' }}>
        <Thumbnail size="sm" src={SAMPLE} alt="기본" />
        <Thumbnail size="sm" />
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div className="text-label-sm">친구탭 아이콘</div>
        <div className="text-label-xs" style={{ color: 'var(--color-text-tertiary)' }}>152 × 152 권장</div>
      </div>
    </div>
  ),
};
