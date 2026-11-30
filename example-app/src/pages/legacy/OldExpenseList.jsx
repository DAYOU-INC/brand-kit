// 存量系统的旧页面（虚构）：1.0 规范出来之前写的，颜色、尺寸写死在代码里
// 演示用：npm run check 会在这里报出所有问题
const s = {
  page: { padding: '20px', background: '#fafafa', fontFamily: 'Arial, sans-serif', fontSize: '13px', color: '#333' },
  title: { fontSize: '22px', color: '#1a73e8', margin: '0 0 16px' },
  table: { width: '100%', borderCollapse: 'collapse', background: '#fff' },
  th: { background: '#1a73e8', color: '#fff', padding: '8px', textAlign: 'left' },
  td: { borderBottom: '1px solid #eee', padding: '8px' },
  dot: (c) => ({ display: 'inline-block', width: '10px', height: '10px', borderRadius: '50%', background: c }),
  btn: { background: '#e53935', color: '#fff', border: 'none', borderRadius: '2px', padding: '6px 14px', cursor: 'pointer' },
};
const COLOR = { pending: '#1a73e8', approved: '#43a047', returned: '#fb8c00', rejected: '#e53935', paid: '#43a047' };

export default function OldExpenseList({ rows }) {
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
