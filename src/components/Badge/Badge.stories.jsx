import Badge from './Badge';

export default {
  title: 'Components/Badge',
  component: Badge,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
pill 모양 안의 작은 텍스트. 누르지 않는다.

- \`primary\`: 기본
- \`accent\`: 강조
- \`overlay\`: 이미지 위에 겹쳐 표시하는 배지. 어떤 이미지 위에서도 읽힌다(ImageViewer의 지표 등)

세 variant의 크기가 같고, 텍스트는 한 줄이다.
        `,
      },
    },
  },
  argTypes: { variant: { control: 'radio', options: ['primary', 'accent', 'overlay'] } },
};

export const Default = { name: '기본', args: { children: '추천', variant: 'primary' } };

export const Variants = {
  name: 'variant 셋',
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: 'flex', gap: 'var(--spacing-2)', alignItems: 'center' }}>
      <Badge>추천</Badge>
      <Badge variant="accent">전문가용</Badge>
      <Badge variant="overlay">👀 30 · ❤️ 15</Badge>
    </div>
  ),
};

/* 밝은·어두운 이미지 견본 위에서 읽히는지 본다 */
const 그림 = (fill) => ({
  position: 'relative', width: 200, height: 200, background: fill, /* @token-ok 견본 그림 색 */
});

export const OnImage = {
  name: '이미지 위(overlay)',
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
