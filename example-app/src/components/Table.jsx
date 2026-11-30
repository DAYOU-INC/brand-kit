import { Tag } from './Feedback.jsx';

const money = new Intl.NumberFormat('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

/**
 * 表格。
 * - columns：[{ key, title, type, render }]；type 为 text、money、date、status
 *   - money：右对齐、千分位、两位小数（UED-08）
 *   - status：值是 { tone, text }，用 Tag 显示（UED-09）
 * - empty 必填：没有数据时显示什么、下一步做什么（UED-05），如 { title: '还没有报销单', description: '点右上角“新建报销单”' }
 */
export function Table({ columns, data = [], empty, rowKey = 'id' }) {
  const cell = (col, row) => {
    const v = row[col.key];
    if (col.render) return col.render(v, row);
    if (col.type === 'money') return money.format(v);
    if (col.type === 'status') return <Tag tone={v.tone}>{v.text}</Tag>;
    return v;
  };
  return (
    <div className="ui-table-wrap">
      <table className="ui-table">
        <thead>
          <tr>{columns.map((c) => <th key={c.key} className={c.type === 'money' ? 'is-num' : undefined}>{c.title}</th>)}</tr>
        </thead>
        <tbody>
          {data.map((row) => (
            <tr key={row[rowKey]}>
              {columns.map((c) => <td key={c.key} className={c.type === 'money' ? 'is-num' : undefined}>{cell(c, row)}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
      {data.length === 0 && (
        <div className="ui-table__empty">
          <div className="ui-table__empty-title">{empty?.title}</div>
          <div>{empty?.description}</div>
        </div>
      )}
    </div>
  );
}
