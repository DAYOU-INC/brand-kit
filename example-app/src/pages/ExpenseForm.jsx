// 场景 B 的参考结果：设计师先画了线框（demo/线框图-新建报销单.svg），AI 套用标准组件和规则
import { useState } from 'react';
import { Page, PageHeader, Card, Stack, Button, FormField, Input, Select, Alert } from '../components/index.js';
import { CATEGORIES } from './data.js';

const LIMIT = 50000;

export default function ExpenseForm() {
  const [form, setForm] = useState({ category: '', amount: '', date: '', reason: '' });
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [done, setDone] = useState(false);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = () => {
    const err = {};
    if (!form.category) err.category = '请选择费用类型';
    const n = Number(form.amount);
    if (!form.amount) err.amount = '请填写金额';
    else if (!(n > 0)) err.amount = '金额要大于 0，最多两位小数';
    else if (n > LIMIT) err.amount = '单张报销单不能超过 50,000.00 元，请拆成多张提交';
    if (!form.date) err.date = '请选择发生日期';
    if (form.reason.trim().length < 5) err.reason = '至少写 5 个字，说明这笔费用的用途';
    setErrors(err);
    if (Object.keys(err).length) return;
    setSaving(true);
    setTimeout(() => { setSaving(false); setDone(true); }, 800);
  };

  return (
    <Page>
      <PageHeader title="新建报销单" description="提交后进入部门经理审批，金额超过 5,000.00 元还要财务复核" />
      <Stack gap={4}>
        {done && <Alert type="success" title="已提交审批">审批结果会通过站内消息通知你，也可以在“报销单”列表查看进度。</Alert>}
        <Card title="费用信息">
          <Stack gap={3}>
            <Stack direction="row" gap={4}>
              <FormField label="费用类型" required error={errors.category}><Select options={CATEGORIES} value={form.category} onChange={set('category')} /></FormField>
              <FormField label="金额（元）" required error={errors.amount} help="单张不超过 50,000.00 元"><Input inputMode="decimal" value={form.amount} onChange={set('amount')} /></FormField>
              <FormField label="发生日期" required error={errors.date}><Input type="date" value={form.date} onChange={set('date')} /></FormField>
            </Stack>
            <FormField label="用途说明" required error={errors.reason} help="写清时间、地点、事由，方便审批"><Input multiline value={form.reason} onChange={set('reason')} /></FormField>
          </Stack>
        </Card>
        <Stack direction="row" gap={2} justify="end">
          <Button>存为草稿</Button>
          <Button variant="primary" loading={saving} onClick={submit}>提交审批</Button>
        </Stack>
      </Stack>
    </Page>
  );
}
