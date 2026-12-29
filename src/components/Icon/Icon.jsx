/* lucide-react를 import *로 가져오면 tree-shaking이 안 돼 전체가 번들된다. 쓰는 아이콘만 이름으로 import한다 */
import {
  Home, Palette, Bell, Settings,
  ChevronRight, ChevronLeft, ChevronDown,
  Minus, Check, Info,
  Upload, Download, Pencil, Trash2,
  Image, Layers, Menu, MoreHorizontal,
  User, LogOut,
  Folder, FolderPlus, Astroid, RotateCcw, Undo2,
  CircleHelp,
  Search,
  ImagePlus,
  Eraser,
  ArrowLeft,
  ArrowUp,
  ArrowUpDown,
  Siren,
  Wallpaper, Brush,
  LayersArrowUp, LayersArrowDown,
  Smile,
  Copy,
  ArrowRight,
  Moon, Sun, WandSparkles, Shuffle, SquareArrowOutUpRight,
  MessageCirclePlus, Scan, ScanSquare, RulerDimensionLine, MoveVertical, MoveHorizontal,
  Heart, Repeat,
  ScanFace, BicepsFlexed, Footprints,
  Cookie,
  SlidersHorizontal,
  createLucideIcon,
} from 'lucide-react';

/* X·Plus는 두 획을 한 path로 합쳐 다시 만든다. iOS Safari에서 겹친 획의 경계가 밝게 끊기는 렌더링 문제를 피한다 */
const X = createLucideIcon('x', [['path', { d: 'M18 6 6 18M6 6l12 12', key: 'x' }]]);
const Plus = createLucideIcon('plus', [['path', { d: 'M5 12h14M12 5v14', key: 'plus' }]]);

/* 설치된 lucide-react(1.37.0)에 없는 아이콘. path는 Lucide 1.96.0의 rows-2-plus-bottom 그대로다 */
const Rows2PlusBottom = createLucideIcon('rows-2-plus-bottom', [
  ['path', { d: 'M12 22v-6', key: 'v' }],
  ['path', { d: 'M18.464 21H19a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h.535', key: 'frame' }],
  ['path', { d: 'M21 12H3', key: 'row' }],
  ['path', { d: 'M9 19h6', key: 'h' }],
]);

const ICONS = {
  Home, Palette, Bell, Settings,
  ChevronRight, ChevronLeft, ChevronDown,
  X, Plus, Minus, Check, Info,
  Upload, Download, Pencil, Trash2,
  Image, Layers, Menu, MoreHorizontal,
  User, LogOut,
  Folder, FolderPlus, Astroid, RotateCcw, Undo2,
  CircleHelp, Search, ImagePlus, Eraser,
  ArrowLeft, ArrowRight, ArrowUp, ArrowUpDown, Siren,
  Wallpaper, Brush, Smile,
  LayersArrowUp, LayersArrowDown, Copy,
  Moon, Sun, WandSparkles, Shuffle, SquareArrowOutUpRight,
  MessageCirclePlus, Scan, ScanSquare, RulerDimensionLine, MoveVertical, MoveHorizontal,
  Heart, Repeat,
  ScanFace, BicepsFlexed, Footprints,
  Cookie,
  SlidersHorizontal,
  Rows2PlusBottom,
};

const SIZES = { sm: 20, md: 24 };

/* 실제 굵기(화면 px)를 Lucide strokeWidth 단위(viewBox 24 기준)로 바꿔 넘긴다.
   absoluteStrokeWidth는 사용처가 넘기는 strokeWidth의 단위를 바꾸므로 쓰지 않는다 */
const STROKE_PX = { sm: 1.5, md: 2 };
const strokeOf = (size) => (STROKE_PX[size] * 24) / SIZES[size];

export default function Icon({ name, size = 'md', className, style, color, ...props }) {
  const LucideIcon = ICONS[name];
  if (!LucideIcon) return null;
  return (
    <LucideIcon
      size={SIZES[size]}
      strokeWidth={strokeOf(size)}
      color={color ?? 'currentColor'}
      className={className}
      style={style}
      aria-hidden="true"
      {...props}
    />
  );
}
