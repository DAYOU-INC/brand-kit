import { useState } from 'react';
import { Modal } from './Modal.jsx';

/**
 * 按钮。
 * - variant：primary 主按钮（每个区域最多一个，UED-07）、default 普通、danger 危险、text 文字按钮
 * - danger 按钮必须带 confirm，点了先弹二次确认，写清会发生什么（UED-04）
 * - loading 时按钮不可再点，避免重复提交
 */
export function Button({ variant = 'default', loading = false, disabled = false, confirm, confirmTitle, confirmOkText, onClick, children, type = 'button' }) {
  const [asking, setAsking] = useState(false);
  const cls = ['ui-btn', variant !== 'default' && `ui-btn--${variant}`].filter(Boolean).join(' ');
  const handle = (e) => (confirm ? setAsking(true) : onClick?.(e));
  return (
    <>
      <button type={type} className={cls} disabled={disabled || loading} aria-busy={loading || undefined} onClick={handle}>
        {loading && <span className="ui-spinner" aria-hidden="true" />}
        {children}
      </button>
      {confirm && (
        <Modal
          open={asking}
          title={confirmTitle || `确认${children}？`}
          okText={confirmOkText || children}
          danger={variant === 'danger'}
          onCancel={() => setAsking(false)}
          onOk={(e) => { setAsking(false); onClick?.(e); }}
        >
          {confirm}
        </Modal>
      )}
    </>
  );
}
