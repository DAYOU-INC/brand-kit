// 主题：同一份页面代码，标准、明快、严肃三套令牌并排看。用法和选择依据见 ued/主题.md
import { PageHeader, Card, Stack, Button, FormField, Input, Select, Table, Tag, Alert } from '../components/index.js';
import ExpenseList from '../pages/ExpenseList.jsx';
import { STATUS, CATEGORIES, EXPENSES } from '../pages/data.js';

const THEMES = [
  { id: 'default', name: '标准', fit: '通用后台，大多数系统的默认选择' },
  { id: 'bright', name: '明快', fit: '员工自助、移动办公、高频轻操作：宽松、圆润、颜色活泼' },
  { id: 'serious', name: '严肃', fit: '财务、审批、合规、数据密集：紧凑、方正、颜色克制' },
];

const columns = [
  { key: 'id', title: '单号' },
  { key: 'amount', title: '金额（元）', type: 'money' },
  { key: 'status', title: '状态', type: 'status' },
];
const rows = EXPENSES.slice(0, 4).map((r) => ({ ...r, status: STATUS[r.status] }));

// 同一段页面代码，三个主题里一行没改
function Sample() {
  return (
    <Stack gap={4}>
      <PageHeader title="报销单" description="本部门的报销申请" actions={<Button variant="primary">新建报销单</Button>} />
      <Alert type="info" title="金额超过 5,000.00 元还要财务复核" />
      <Card title="筛选">
        <Stack gap={3}>
          <FormField label="费用类型"><Select options={CATEGORIES} /></FormField>
          <FormField label="金额（元）" error="单张不能超过 50,000.00 元，请拆成多张提交"><Input defaultValue="62000" /></FormField>
        </Stack>
      </Card>
      <Stack direction="row" gap={2}>
        <Button variant="primary">提交审批</Button>
        <Button>存为草稿</Button>
        <Button variant="danger" confirm="删除后不能恢复。" confirmOkText="删除">删除</Button>
      </Stack>
      <Stack direction="row" gap={2}>{Object.values(STATUS).map((s) => <Tag key={s.text} tone={s.tone}>{s.text}</Tag>)}</Stack>
      <Table columns={columns} data={rows} empty={{ title: '没有报销单' }} />
    </Stack>
  );
}

export default { title: '主题', parameters: { layout: 'fullscreen' } };

export const 三种主题对比 = () => (
  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(340px, 1fr))', gap: 'var(--ui-space-4)', overflowX: 'auto' }}>
    {THEMES.map((t) => (
      <div key={t.id} data-theme={t.id} className="ui-root" style={{ padding: 'var(--ui-space-6)', border: '1px solid var(--ui-color-border)' }}>
        <Stack gap={4}>
          <div>
            <Tag tone="info">{t.name}</Tag>
            <p style={{ margin: 'var(--ui-space-2) 0 0', color: 'var(--ui-color-text-secondary)' }}>{t.fit}</p>
          </div>
          <Sample />
        </Stack>
      </div>
    ))}
  </div>
);
三种主题对比.parameters = { docs: { description: { story: '同一段页面代码，只换令牌。组件、UED 规则、业务说明都不变；每个主题的文字对比度都 ≥ 4.5:1（见 build/ui-contrast.md）。' } } };

const page = (id) => () => <div data-theme={id} className="ui-root"><ExpenseList /></div>;
export const 明快_报销单列表 = page('bright');
export const 严肃_报销单列表 = page('serious');
