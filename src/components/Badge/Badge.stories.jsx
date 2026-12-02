import Badge from './Badge';

export default {
  title: 'Components/Badge',
  component: Badge,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
알약 안의 작은 글(\`text-label-xs\`). 누르지 않는다. 덕꾸 앱 Badge와 같은 이름·모양이다.

- \`primary\`: 회색 면(\`bg-tertiary\`)에 \`text-secondary\`. 기본
- \`accent\`: 옅은 강조 면(\`bg-accent-subtle\`)에 \`text-accent\`
- \`overlay\`: **그림 위에 얹는 배지.** 덮개 면(\`bg-overlay\`)에 흰 글(\`text-oninverse\`). 어떤 그림 위에서도 읽힌다(그림 뷰어의 지표 등)

크기는 셋이 같다. 위아래 2·좌우 8, 반경 \`radius-full\`, 한 줄.
        `,
      },
    },
  },
  argTypes: { variant: { control: 'radio', options: ['primary', 'accent', 'overlay'] } },
};

export const Default = { name: '기본', args: { children: '추천', variant: 'primary' } };

export const Variants = {
  name: '모양 셋',
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: 'flex', gap: 'var(--spacing-2)', alignItems: 'center' }}>
      <Badge>추천</Badge>
      <Badge variant="accent">전문가용</Badge>
      <Badge variant="overlay">👀 30 · ❤️ 15</Badge>
    </div>
  ),
};

/* 견본 그림. 밝은 그림·어두운 그림 위에서 다 읽히는지 본다 */
const 그림 = (fill) => ({
  position: 'relative', width: 200, height: 200, background: fill, /* @token-ok 견본 그림 색 */
});

export const OnImage = {
  name: '그림 위(overlay)',
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: 'flex', gap: 'var(--spacing-4)' }}>
      {['#ffe2ec', '#2a2a2a'].map((fill) => ( /* @token-ok 견본 그림 색 */
        <div key={fill} style={그림(fill)}>
          <div style={{ position: 'absolute', insetInline: 0, insetBlockEnd: 'var(--spacing-3)', display: 'flex', justifyContent: 'center' }}>
            <Badge variant="overlay">👀 30 · ❤️ 15</Badge>
          </div>
        </div>
      ))}
    </div>
  ),
};
