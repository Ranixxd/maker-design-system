import { forwardRef } from 'react';
import Icon from '../Icon/index.js';
import styles from './TextField.module.css';

const TextField = forwardRef(function TextField({
  id,
  label,
  required = false,
  placeholder,
  value,
  onChange,
  hint,
  type = 'text',
  invalid = false,
  error,
  multiline = false,
  rows = 6,
  action,
  ...inputProps
}, ref) {
  const bad = invalid || !!error;
  const errorId = error && id ? `${id}-error` : undefined;
  return (
    <div className={styles.field}>
      {label && (
        <label htmlFor={id} className={`text-label-md ${styles.label}`}>
          {label}
          {required && <span className={styles.req} aria-hidden="true" />}
        </label>
      )}
      {multiline ? (
      <textarea
        ref={ref}
        id={id}
        rows={rows}
        className={`text-body-md ${styles.input} ${styles.area}`}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        aria-required={required || undefined}
        data-invalid={bad || undefined}
        aria-invalid={bad || undefined}
        aria-describedby={errorId}
        {...inputProps}
      />
      ) : (
      <div className={styles.inputWrap}>
      <input
        ref={ref}
        id={id}
        type={type}
        className={`text-body-md ${styles.input} ${action ? styles.withAction : ''}`}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        aria-required={required || undefined}
        data-invalid={bad || undefined}
        aria-invalid={bad || undefined}
        aria-describedby={errorId}
        {...inputProps}
      />
      {action && (
        /* pointerdown 기본 동작을 막아 input 포커스를 유지한다. 포커스가 빠지면 모바일 키보드가 닫혔다 다시 열린다 */
        <button type="button" className={styles.action} aria-label={action['aria-label']}
          onPointerDown={(e) => e.preventDefault()} onClick={action.onClick} tabIndex={inputProps.tabIndex}>
          <Icon name={action.icon} size="sm" />
        </button>
      )}
      </div>
      )}
      {error && (
        <div id={errorId} role="alert" className={`text-body-sm ${styles.error}`}>{error}</div>
      )}
      {hint && (
        /* hint에 <ul>이 올 수 있어 span이 아니라 div로 감싼다 */
        <div className={`text-body-sm ${styles.hint}`}>{hint}</div>
      )}
    </div>
  );
});

export default TextField;
