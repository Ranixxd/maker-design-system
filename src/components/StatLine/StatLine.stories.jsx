import StatLine from './StatLine';

export default {
  title: 'Components/StatLine',
  component: StatLine,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
좋아요·이어 만들기 지표 행. 게시글 상세의 메타 영역(\`PostMeta\`)과 리스트 카드(\`MediaCard\`의 \`meta\`)가 같은 행을 쓴다.
\`PostMeta\`에는 \`likes\`·\`takes\`·\`takesLabel\` 값을 넘기면 PostMeta가 이 행을 렌더링한다. 카드에는 \`meta\`에 이 부품을 넣는다.

**규칙**
- 이모지가 아니라 \`Icon\` 픽토그램이다(좋아요 \`Heart\`, 이어 만들기 \`Repeat\`). 클릭을 유도하는 영역(\`BottomCta\`의 좋아요 버튼)과 좋아요를 눌렀을 때 터지는 하트는 이 부품이 아니라 이모지 그대로다
- 텍스트 크기·색은 부모 컨테이너가 정한다. \`PostMeta\` 안에서는 \`text-body-sm\` secondary, 리스트 카드 하단에서는 \`text-label-sm\`이다. 숫자를 굵게 쓰지 않는다. 아이콘은 텍스트 색을 따른다
- \`takes\`를 안 주면(\`undefined\`) 좋아요만 표시된다. 이어 만들기가 없는 글에 쓴다. 0은 "0"으로 표시된다
- \`takesLabel\`은 이어 만든 수 뒤에 붙는 텍스트다('명이 이어 만들었어요'). 0이면 숫자만 표시된다
- 스크린 리더 이름(\`aria-label\`): 좋아요는 "좋아요 N", 이어 만들기는 \`takesLabel\`이 없을 때 "이어 만든 수 N"
  - \`likesAriaLabel\`(기본 '좋아요')·\`takesAriaLabel\`(기본 '이어 만든 수')로 바꾼다. 텍스트면 숫자 앞에 붙고, 어순이 다르면 \`(n) => 완성된 이름\` 함수를 준다
        `,
      },
    },
  },
  decorators: [(Story) => <div className="text-body-sm" style={{ color: 'var(--color-text-secondary)' }}><Story /></div>],
};

export const Default = {
  name: '기본(카드)',
  args: { likes: 12, takes: 34 },
};

export const WithLabel = {
  name: 'takesLabel 있음(상세)',
  args: { likes: 12, takes: 3, takesLabel: '명이 이어 만들었어요' },
};

export const Zero = {
  name: '0일 때',
  args: { likes: 0, takes: 0, takesLabel: '명이 이어 만들었어요' },
};

export const LikesOnly = {
  name: '좋아요만',
  args: { likes: 12 },
};

export const InLabel = {
  name: '카드 하단(text-label-sm)',
  parameters: { controls: { disable: true } },
  render: () => <span className="text-label-sm"><StatLine likes={12} takes={34} /></span>,
};
