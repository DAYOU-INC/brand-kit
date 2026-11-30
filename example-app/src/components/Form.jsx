import { useId, cloneElement } from 'react';

/**
 * 表单项：标签在上，必填加红色星号，说明和错误提示在字段下方（UED-10）。
 * error 要说清怎么改，比如“金额不能超过 50,000.00”，不要只写“格式错误”。
 */
export function FormField({ label, required = false, help, error, children }) {
  const id = useId();
  const field = cloneElement(children, { id, 'aria-invalid': error ? true : undefined, 'aria-describedby': error || help ? `${id}-tip` : undefined });
  return (
    <div className="ui-field">
      <label className="ui-field__label" htmlFor={id}>{label}{required && <span className="ui-field__required" aria-hidden="true">*</span>}</label>
      {field}
      {error ? <span id={`${id}-tip`} className="ui-field__error">{error}</span> : help && <span id={`${id}-tip`} className="ui-field__help">{help}</span>}
    </div>
  );
}

/** 单行输入框。放在 FormField 里用。multiline 为多行。 */
export function Input({ multiline = false, ...props }) {
  return multiline ? <textarea className="ui-input" rows={3} {...props} /> : <input className="ui-input" {...props} />;
}

/** 下拉选择。options 是 [{ value, label }]；placeholder 作为第一项“请选择”。 */
export function Select({ options = [], placeholder = '请选择', ...props }) {
  return (
    <select className="ui-select" {...props}>
      <option value="">{placeholder}</option>
      {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
    </select>
  );
}
