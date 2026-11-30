// 场景 A 的参考结果，也是存量页面“重建”后的样子：只用标准组件和令牌
import { useState } from 'react';
import { Page, PageHeader, Card, Stack, Button, FormField, Input, Select, Table, Alert } from '../components/index.js';
import { EXPENSES, STATUS, DEPARTMENTS } from './data.js';

const columns = [
  { key: 'id', title: '单号' },
  { key: 'applicant', title: '申请人' },
  { key: 'dept', title: '部门' },
  { key: 'category', title: '费用类型' },
  { key: 'amount', title: '金额（元）', type: 'money' },
  { key: 'date', title: '提交日期' },
  { key: 'status', title: '状态', type: 'status' },
];

export default function ExpenseList() {
  const [dept, setDept] = useState('');
  const [keyword, setKeyword] = useState('');
  const [rows, setRows] = useState(EXPENSES);
  const [notice, setNotice] = useState(null);
  const deptName = DEPARTMENTS.find((d) => d.value === dept)?.label;
  const data = rows
    .filter((r) => !deptName || r.dept === deptName)
    .filter((r) => !keyword || r.id.includes(keyword) || r.applicant.includes(keyword))
    .map((r) => ({ ...r, status: STATUS[r.status] }));
  const rejected = rows.filter((r) => r.status === 'rejected');

  return (
    <Page>
      <PageHeader title="报销单" description="查看和处理本部门的报销申请" actions={<Button variant="primary">新建报销单</Button>} />
      <Stack gap={4}>
        {notice && <Alert type="success" title={notice} />}
        <Card>
          <Stack direction="row" gap={4}>
            <FormField label="部门"><Select options={DEPARTMENTS} placeholder="全部部门" value={dept} onChange={(e) => setDept(e.target.value)} /></FormField>
            <FormField label="单号或申请人"><Input placeholder="如 BX-2026-0142 或 王晓" value={keyword} onChange={(e) => setKeyword(e.target.value)} /></FormField>
          </Stack>
        </Card>
        <Stack direction="row" justify="between">
          <span>共 {data.length} 条</span>
          <Button
            variant="danger"
            disabled={rejected.length === 0}
            confirm={`将删除 ${rejected.length} 张已驳回的报销单，删除后不能恢复。`}
            confirmTitle="删除已驳回的报销单？"
            confirmOkText="删除"
            onClick={() => { setRows(rows.filter((r) => r.status !== 'rejected')); setNotice(`已删除 ${rejected.length} 张已驳回的报销单`); }}
          >
            删除已驳回
          </Button>
        </Stack>
        <Table columns={columns} data={data} empty={{ title: '没有符合条件的报销单', description: '换个部门或关键词再试，或点右上角“新建报销单”' }} />
      </Stack>
    </Page>
  );
}
