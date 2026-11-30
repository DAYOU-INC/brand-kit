import { Button } from './Button.jsx';

/**
 * 弹窗：必须有标题（title）和说清动作的按钮文案（okText），不用“确定”“OK”（UED-06）。
 * danger 为 true 时主按钮显示为危险样式，用于删除、驳回等不可撤销的操作。
 */
export function Modal({ open, title, children, okText, cancelText = '取消', danger = false, onOk, onCancel, inline = false }) {
  if (!open) return null;
  const box = (
    <div className="ui-modal" role="dialog" aria-modal="true" aria-label={title}>
      <h2 className="ui-modal__title">{title}</h2>
      <div className="ui-modal__body">{children}</div>
      <div className="ui-stack ui-stack--row ui-stack--end ui-gap-2">
        <Button onClick={onCancel}>{cancelText}</Button>
        <Button variant={danger ? 'danger' : 'primary'} onClick={onOk}>{okText}</Button>
      </div>
    </div>
  );
  return inline ? box : <div className="ui-modal-mask">{box}</div>;
}
