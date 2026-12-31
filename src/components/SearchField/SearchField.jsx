import { forwardRef } from 'react';
import Icon from '../Icon/Icon';
import styles from './SearchField.module.css';

const SearchField = forwardRef(function SearchField({
  value,
  onChange,
  onClear,
  clearLabel = '지우기',
  placeholder,
  className,
  ...inputProps
}, ref) {
  const has = value !== undefined ? String(value).length > 0 : undefined;
  return (
    <div className={[styles.root, className].filter(Boolean).join(' ')}>
      <Icon name="Search" size="sm" className={styles.icon} />
      <input
        ref={ref}
        type="search"
        className={`text-body-md ${styles.input}`}
        placeholder={placeholder}
        autoComplete="off"
        value={value}
        onChange={onChange ? (e) => onChange(e.target.value) : undefined}
        {...inputProps}
      />
      {onClear && has !== false && (
        <button type="button" className={styles.clear} aria-label={clearLabel} onClick={onClear}>
          <span className={styles.clearDot} aria-hidden="true"><Icon name="X" size="sm" strokeWidth={3} className={styles.clearX} /></span>
        </button>
      )}
    </div>
  );
});

export default SearchField;
