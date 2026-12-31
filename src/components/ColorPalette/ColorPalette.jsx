import SelectTile from '../SelectTile/index.js';
import SelectRow from '../SelectRow/index.js';
import Popover from '../Popover/index.js';
import ColorPickerPopup from '../ColorPickerPopup/index.js';
import MenuItem from '../MenuItem/index.js';
import Icon from '../Icon/index.js';
import { tileCoverClass } from '../SelectTile/index.js';
import styles from './ColorPalette.module.css';

function PhotoTile({ src, selected, loading, label, menu, size }) {
  return (
    <Popover portal side="top" align="start" label={label} panelClassName={styles.menuPop}
      trigger={(
        <SelectTile size={size} label={label} selected={!!selected} aria-busy={loading || undefined}>
          {loading ? <span className={styles.spin} aria-hidden="true" />
            : src ? <img className={tileCoverClass} src={src} alt="" draggable={false} /> : <Icon name="ImagePlus" size="sm" />}
        </SelectTile>
      )}>
      {(close) => menu.map((m) => (
        <MenuItem key={m.label} label={m.label} onClick={() => { close(false); m.onClick?.(); }} />
      ))}
    </Popover>
  );
}

export default function ColorPalette({
  colors,
  value,
  onChange,
  picker,
  customTile,
  photo,
  leading,
  size = 'md',
  align = 'start',
  label,
  colorLabel = '색',
  customLabel = '색 직접 고르기',
  className,
}) {
  const named = (l) => (typeof l === 'function' ? l(label) : label + ' ' + l);
  const custom = value != null && !colors.some((c) => c.value === value);
  const hasCustom = picker || customTile;
  const tile = hasCustom && (
    <SelectTile size={size} label={named(customLabel)} selected={custom} fill="rainbow" />
  );
  const opt = picker === true ? {} : picker || {};
  return (
    <SelectRow leading={photo ? <PhotoTile size={size} {...photo} label={photo.label || label + ' 사진'} /> : leading} label={named(colorLabel)} align={align} className={className}>
      {colors.map((c) => (
        <SelectTile key={c.value} size={size} label={label + ' ' + c.label} selected={value === c.value} fill={c.value} onClick={() => onChange?.(c.value)} />
      ))}
      {tile && (picker
        ? <ColorPickerPopup trigger={tile} value={value || opt.start || '#ffffff'} onChange={onChange} title={opt.title || named(colorLabel)}
            applyLabel={opt.applyLabel} hexLabel={opt.hexLabel} copyLabel={opt.copyLabel} closeLabel={opt.closeLabel} />
        : customTile(tile))}
    </SelectRow>
  );
}
