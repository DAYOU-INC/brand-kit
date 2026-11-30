// 页面示例：三种场景的参考结果，以及存量页面改造前后
import ExpenseList from '../pages/ExpenseList.jsx';
import ExpenseForm from '../pages/ExpenseForm.jsx';
import OldExpenseList from '../pages/legacy/OldExpenseList.jsx';
import ReskinnedExpenseList from '../pages/legacy/ReskinnedExpenseList.jsx';
import { EXPENSES } from '../pages/data.js';

export default { title: '页面示例', parameters: { layout: 'fullscreen' } };

export const 场景A_报销单列表 = () => <ExpenseList />;
export const 场景B_新建报销单 = () => <ExpenseForm />;
场景B_新建报销单.parameters = { docs: { description: { story: '由 demo/线框图-新建报销单.svg 套规范得到。点“提交审批”看错误提示。' } } };
export const 场景C_旧页面 = () => <OldExpenseList rows={EXPENSES} />;
场景C_旧页面.parameters = { docs: { description: { story: 'npm run check 报 28 个问题。' } } };
export const 场景C_换皮后 = () => <ReskinnedExpenseList rows={EXPENSES} />;
场景C_换皮后.parameters = { docs: { description: { story: '只换了样式，还剩 4 个结构问题（原生控件、删除不确认、金额格式）。' } } };
export const 场景C_重建后 = () => <ExpenseList />;
