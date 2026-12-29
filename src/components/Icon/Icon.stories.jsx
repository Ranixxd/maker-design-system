import Icon from './Icon';

export default {
  title: 'Components/Icon',
  component: Icon,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `Lucide React 기반 아이콘 래퍼. 크기(\`sm\`·\`md\`)와 크기별 선 굵기를 맞춰 렌더링한다. 앱(덕꾸)도 같은 규칙을 따른다.

**선 굵기**
- \`sm\`·\`md\`로 그릴 때는 \`strokeWidth\`를 넘기지 않는다. 넘기면 Lucide의 viewBox 24 기준 값으로 그대로 덮어쓴다(실제 굵기 = \`strokeWidth × 렌더링 크기 / 24\`)
- CSS로 크기를 바꾼 아이콘은 그 크기에서 다시 계산해 넘긴다. 지금 그런 곳: SearchField 지우기 X, EditFab, Chip 지우기, CornerButton
- svg를 직접 렌더링하는 부품도 같은 규칙을 따른다(ObjectBox 좌우 반전)

**등록된 이름만 된다.** 번들 크기를 지키려고 아래 CommonIcons 목록만 \`Icon.jsx\`에 정적으로 import해 둔다.
목록에 없는 이름을 넘기면 아무것도 렌더링하지 않는다. 새 아이콘이 필요하면 \`Icon.jsx\`의 import·ICONS와
이 페이지의 CommonIcons 목록에 함께 추가한다.

**뒤로 가기는 \`ArrowLeft\`를 쓴다.** 쉐브론(\`ChevronLeft\`)은 더보기·펼치기로 읽힌다.`,
      },
    },
  },
  argTypes: {
    name: {
      control: 'text',
      description: '등록된 아이콘 이름 (PascalCase). 아래 CommonIcons 참고 — 목록에 없으면 렌더링되지 않는다.',
    },
    size: {
      control: 'radio',
      options: ['sm', 'md'],
      description: '`sm` / `md`',
    },
    color: {
      control: 'color',
      description: 'CSS color 값. 기본값 `currentColor` — 부모의 color를 상속.',
    },
  },
};

export const Small = {
  name: 'sm (20px)',
  args: { name: 'Home', size: 'sm' },
};

export const Medium = {
  name: 'md (24px)',
  args: { name: 'Home', size: 'md' },
};

export const CommonIcons = {
  name: '자주 쓰는 아이콘',
  parameters: {
    docs: {
      description: {
        story: '앱에서 자주 사용하는 아이콘 모음. 이름을 클릭하면 Lucide 사이트로 이동.',
      },
    },
    controls: { disable: true },
  },
  render: () => {
    const icons = [
      'Home', 'Palette', 'Bell', 'Settings', 'ChevronRight', 'ChevronLeft',
      'ChevronDown', 'X', 'Plus', 'Minus', 'Check', 'Info',
      'Upload', 'Download', 'Pencil', 'Trash2', 'Image', 'Layers',
      'Menu', 'MoreHorizontal', 'User', 'LogOut',
      'Folder', 'FolderPlus', 'Astroid', 'RotateCcw', 'Undo2',
      'CircleHelp', 'Search', 'ImagePlus', 'Eraser',
      'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowUpDown', 'Siren',
      'Wallpaper', 'Brush', 'Smile', 'LayersArrowUp', 'LayersArrowDown', 'Copy',
      'Moon', 'Sun', 'WandSparkles', 'Shuffle', 'SquareArrowOutUpRight',
      'MessageCirclePlus', 'Scan', 'ScanSquare', 'RulerDimensionLine', 'MoveVertical', 'MoveHorizontal',
      'Heart', 'Repeat',
      'ScanFace', 'BicepsFlexed', 'Footprints',
      'Cookie',
      'SlidersHorizontal',
      'Rows2PlusBottom',
    ];
    return (
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24 }}>
        {icons.map((name) => (
          <div
            key={name}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 6,
              padding: '12px 8px',
              borderRadius: 8,
              minWidth: 64,
              background: 'var(--color-bg-secondary)',
            }}
          >
            <Icon name={name} size="md" />
            <span style={{ fontSize: 11, color: 'var(--color-text-secondary)' }}>{name}</span>
          </div>
        ))}
      </div>
    );
  },
};
