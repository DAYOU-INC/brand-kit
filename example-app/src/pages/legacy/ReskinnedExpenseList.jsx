// 同一个旧页面“换皮”后：页面结构和交互一行没动，只把写死的颜色、尺寸换成令牌（和 OldExpenseList.jsx 只差 s 和 COLOR 两段）
// 视觉拉齐了；但原生按钮和表格、删除不确认、状态只有颜色这些结构问题还在，npm run check 仍会报出来
const s = {
  page: { padding: 'var(--ui-space-8)', background: 'var(--ui-color-bg)', fontFamily: 'var(--ui-font-family)', fontSize: 'var(--ui-font-size-md)', color: 'var(--ui-color-text)' },
  title: { fontSize: 'var(--ui-font-size-xl)', color: 'var(--ui-color-text)', margin: '0 0 var(--ui-space-4)' },
  table: { width: '100%', borderCollapse: 'collapse', background: 'var(--ui-color-surface)' },
  th: { background: 'var(--ui-color-bg)', color: 'var(--ui-color-text-secondary)', padding: 'var(--ui-space-3) var(--ui-space-4)', textAlign: 'left' },
  td: { borderBottom: '1px solid var(--ui-color-border)', padding: 'var(--ui-space-3) var(--ui-space-4)' },
  dot: (c) => ({ display: 'inline-block', width: 'var(--ui-space-2)', height: 'var(--ui-space-2)', borderRadius: '50%', background: c }),
  btn: { background: 'var(--ui-color-surface)', color: 'var(--ui-color-danger)', border: '1px solid var(--ui-color-danger)', borderRadius: 'var(--ui-radius-control)', padding: 'var(--ui-space-1) var(--ui-space-3)', cursor: 'pointer' },
};
const COLOR = { pending: 'var(--ui-color-info)', approved: 'var(--ui-color-success)', returned: 'var(--ui-color-warning)', rejected: 'var(--ui-color-danger)', paid: 'var(--ui-color-success)' };

export default function ReskinnedExpenseList({ rows }) {
  return (
    <div style={s.page}>
      <h1 style={s.title}>报销管理</h1>
      <table style={s.table}>
        <thead><tr><th style={s.th}>单号</th><th style={s.th}>申请人</th><th style={s.th}>金额</th><th style={s.th}>状态</th><th style={s.th}></th></tr></thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.id}>
              <td style={s.td}>{r.id}</td><td style={s.td}>{r.applicant}</td><td style={s.td}>{r.amount}</td>
              <td style={s.td}><span style={s.dot(COLOR[r.status])} /></td>
              <td style={s.td}><button style={s.btn} onClick={() => alert('已删除')}>删除</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
