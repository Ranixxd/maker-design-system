import { useState } from 'react';
import LoadingScrim from './LoadingScrim';
import Button from '../Button/Button';

export default {
  title: 'Components/LoadingScrim',
  component: LoadingScrim,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
기다리는 동안 덮는 흐린 스크림(오버레이). 가운데에 스피너 하나만 표시된다. 텍스트는 표시하지 않는다.

**어디에 쓰나**
- **편집 캔버스 위:** \`EditCanvas\` 안에 넣는다. 캔버스를 꼭 맞게 덮는다. 모달(시트)에서 고른 뒤 오래 걸리는 일(이미지 모양 따기)은 모달을 바로 닫고 다음 편집 화면을 열어 그 캔버스에서 기다린다
- **화면 전체:** \`fullscreen\`. 편집기를 불러올 때(기본 이미지·저장본·템플릿 받기, 테마 불러오기)

**규칙**
- 화면에는 스피너만 표시된다. \`label\`(기본 "불러오는 중…")은 스크린 리더에만 전달된다
- 편집 캔버스에서 불러오는 일은 누른 타일·버튼이 아니라 이 스크림으로 캔버스 위에 보인다
- 스크림은 보이기만 한다. 그동안 드래그·[완료] 같은 동작은 사용처가 막는다
- 모달에 로딩을 걸어 닫기를 막지 않는다
- \`fullscreen\`이 아니면 \`position\`이 지정된 가장 가까운 부모 컨테이너를 덮는다
        `,
      },
    },
  },
};

export const Box = {
  name: '박스 위',
  render: () => (
    <div style={{ position: 'relative', width: 240, height: 240, borderRadius: 'var(--radius-sm)', background: 'var(--color-bg-tertiary)' }}>
      <LoadingScrim />
    </div>
  ),
};

export const Fullscreen = {
  name: '화면 전체',
  render: () => {
    const [open, setOpen] = useState(false);
    return (
      <>
        <Button onClick={() => { setOpen(true); setTimeout(() => setOpen(false), 2000); }}>2초 덮기</Button>
        <LoadingScrim isOpen={open} fullscreen />
      </>
    );
  },
};
