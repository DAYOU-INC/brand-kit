// 演示应用：顶部切换几个示范页面（地址用 #/xxx，方便截图脚本直接打开）
import { StrictMode, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Stack, Button } from './components/index.js';
import ExpenseList from './pages/ExpenseList.jsx';
import ExpenseForm from './pages/ExpenseForm.jsx';
import OldExpenseList from './pages/legacy/OldExpenseList.jsx';
import ReskinnedExpenseList from './pages/legacy/ReskinnedExpenseList.jsx';
import { EXPENSES } from './pages/data.js';
import './app.css';

export const ROUTES = [
  { path: '/expenses', label: '场景 A：报销单列表', render: () => <ExpenseList /> },
  { path: '/expenses/new', label: '场景 B：新建报销单', render: () => <ExpenseForm /> },
  { path: '/legacy/before', label: '场景 C：旧页面', render: () => <OldExpenseList rows={EXPENSES} /> },
  { path: '/legacy/reskin', label: '场景 C：换皮后', render: () => <ReskinnedExpenseList rows={EXPENSES} /> },
  { path: '/legacy/rebuild', label: '场景 C：重建后', render: () => <ExpenseList /> },
];

function App() {
  const read = () => location.hash.slice(1) || ROUTES[0].path;
  const [path, setPath] = useState(read);
  useEffect(() => {
    const on = () => setPath(read());
    addEventListener('hashchange', on);
    return () => removeEventListener('hashchange', on);
  }, []);
  const route = ROUTES.find((r) => r.path === path) || ROUTES[0];
  return (
    <>
      <nav className="ui-root demo-nav" aria-label="示范页面">
        <Stack direction="row" gap={2}>
          {ROUTES.map((r) => (
            <Button key={r.path} variant={r.path === route.path ? 'primary' : 'text'} onClick={() => { location.hash = r.path; }}>{r.label}</Button>
          ))}
        </Stack>
      </nav>
      <main key={route.path}>{route.render()}</main>
    </>
  );
}

createRoot(document.getElementById('root')).render(<StrictMode><App /></StrictMode>);
