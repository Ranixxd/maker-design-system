import ThumbCard from './ThumbCard';
import IconButton from '../IconButton/IconButton';

export default {
  title: 'Components/ThumbCard',
  component: ThumbCard,
  parameters: {
    docs: {
      description: {
        component: `썸네일 카드(덕꾸 앱 이어서 편집 카드).

- 이미지 영역은 정사각형이다. 크기는 \`size\`로 준다
- 이미지 영역 안(children)은 **사용처가 채운다**(테마는 하단탭 아이콘 더미, 배경은 배경화면을 가운데 기준으로 꽉 채워 자른 것). 배경색도 이미지가 정한다
- 하단 한 행에 \`caption\`(날짜)과 끝의 \`trailing\`([⋯])을 둔다. 이름은 두지 않는다
- 이미지 영역이 버튼이다. 스크린 리더 이름은 \`label\`로 준다
- 가로로 늘어놓을 때는 Carousel에 담는다`,
      },
    },
  },
};

export const Default = {
  render: () => (
    <div style={{ display: 'flex', gap: 'var(--spacing-3)' }}>
      {['오늘', '어제', '10월 20일'].map((d) => (
        <ThumbCard key={d} caption={d} label={`${d} 테마 이어서 편집`}
          trailing={<IconButton icon="MoreHorizontal" size="sm" variant="neutral-weak" aria-label="더보기" />}>
          <span style={{ position: 'absolute', inset: 0, background: 'var(--color-bg-secondary)' }} />
        </ThumbCard>
      ))}
    </div>
  ),
};
