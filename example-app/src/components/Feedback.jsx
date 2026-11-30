/**
 * 状态标签：颜色和文字一起表达状态，不能只有颜色（UED-09）。
 * tone：neutral 草稿、info 待审批、success 已通过、warning 待补充、danger 已驳回。
 */
export function Tag({ tone = 'neutral', children }) {
  return <span className={`ui-tag ui-tag--${tone}`}>{children}</span>;
}

/** 页面内提示：type 为 info、success、warning、error。title 一句话说结论，children 说原因和下一步。 */
export function Alert({ type = 'info', title, children }) {
  return (
    <div className={`ui-alert ui-alert--${type}`} role={type === 'error' ? 'alert' : 'status'}>
      {title && <div className="ui-alert__title">{title}</div>}
      {children && <div className="ui-alert__body">{children}</div>}
    </div>
  );
}
