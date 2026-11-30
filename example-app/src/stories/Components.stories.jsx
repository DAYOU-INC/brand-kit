// 组件：每个组件、每种状态的实物（展示站“组件”一栏）
import { useState } from 'react';
import { Button, Modal, FormField, Input, Select, Tag, Alert, Table, Stack, Card, PageHeader } from '../components/index.js';
import { STATUS, CATEGORIES, EXPENSES } from '../pages/data.js';

export default { title: '组件', tags: ['autodocs'] };

export const 按钮 = () => (
  <Stack gap={4}>
    <Stack direction="row" gap={2}>
      <Button variant="primary">提交审批</Button>
      <Button>存为草稿</Button>
      <Button variant="text">查看明细</Button>
      <Button variant="danger" confirm="删除后不能恢复。" confirmOkText="删除">删除</Button>
    </Stack>
    <Stack direction="row" gap={2}>
      <Button variant="primary" loading>提交中</Button>
      <Button disabled>禁用</Button>
      <Button variant="primary" disabled>禁用的主按钮</Button>
    </Stack>
  </Stack>
);
按钮.parameters = { docs: { description: { story: 'primary 主按钮每个区域最多一个（UED-07）；danger 必须带 confirm（UED-04），点“删除”试试。' } } };

export const 表单 = () => (
  <Stack direction="row" gap={4}>
    <FormField label="费用类型" required><Select options={CATEGORIES} /></FormField>
    <FormField label="金额（元）" required help="单张不超过 50,000.00 元"><Input defaultValue="3280.50" /></FormField>
    <FormField label="金额（元）" required error="单张报销单不能超过 50,000.00 元，请拆成多张提交"><Input defaultValue="62000" /></FormField>
    <FormField label="单号"><Input disabled defaultValue="BX-2026-0142" /></FormField>
  </Stack>
);
表单.parameters = { docs: { description: { story: '依次是：下拉、带说明、出错（提示说清怎么改，UED-10）、禁用。' } } };

export const 状态标签 = () => (
  <Stack direction="row" gap={2}>{Object.values(STATUS).map((s) => <Tag key={s.text} tone={s.tone}>{s.text}</Tag>)}</Stack>
);

export const 提示 = () => (
  <Stack gap={3}>
    <Alert type="info" title="金额超过 5,000.00 元的报销单，经理通过后还要财务复核" />
    <Alert type="success" title="已提交审批">审批结果会通过站内消息通知你。</Alert>
    <Alert type="warning" title="这张报销单被退回补充">请补充发票照片后重新提交。</Alert>
    <Alert type="error" title="提交失败">网络中断，内容已保存为草稿，稍后再试。</Alert>
  </Stack>
);

const columns = [
  { key: 'id', title: '单号' },
  { key: 'applicant', title: '申请人' },
  { key: 'amount', title: '金额（元）', type: 'money' },
  { key: 'status', title: '状态', type: 'status' },
];
const rows = EXPENSES.map((r) => ({ ...r, status: STATUS[r.status] }));
const empty = { title: '没有符合条件的报销单', description: '换个部门或关键词再试，或点右上角“新建报销单”' };

export const 表格 = () => <Table columns={columns} data={rows} empty={empty} />;
表格.parameters = { docs: { description: { story: '金额列右对齐、两位小数、千分位（UED-08）；状态用标签（UED-09）。' } } };
export const 表格空状态 = () => <Table columns={columns} data={[]} empty={empty} />;

export const 弹窗 = () => {
  const [open, setOpen] = useState(false);
  return (
    <Stack gap={4}>
      <Modal open inline title="删除已驳回的报销单？" okText="删除" danger onOk={() => {}} onCancel={() => {}}>将删除 1 张已驳回的报销单，删除后不能恢复。</Modal>
      <Stack direction="row" gap={2}><Button onClick={() => setOpen(true)}>打开普通弹窗</Button></Stack>
      <Modal open={open} title="提交审批？" okText="提交审批" onOk={() => setOpen(false)} onCancel={() => setOpen(false)}>提交后不能再修改，经理审批通过前可以撤回。</Modal>
    </Stack>
  );
};

export const 页面框架 = () => (
  <Stack gap={4}>
    <PageHeader title="报销单" description="查看和处理本部门的报销申请" actions={<Button variant="primary">新建报销单</Button>} />
    <Card title="筛选条件"><Stack direction="row" gap={4}><FormField label="部门"><Select options={[]} placeholder="全部部门" /></FormField></Stack></Card>
  </Stack>
);
