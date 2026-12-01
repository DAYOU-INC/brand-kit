// UED 规则正反例：每条规则一组“这样做 / 不要这样”，从组件代码直接渲染。规则全文见 ued/README.md
// “不要这样”故意写了违反规则的代码，stories 不在 npm run check 的检查范围内
import { useState } from 'react';
import { Button, Modal, FormField, Input, Tag, Table, Stack, Card } from '../components/index.js';

function Rule({ id, title, level, why, good, bad }) {
  const panel = (label, tone, content) => (
    <div style={{ flex: 1, minWidth: 0 }}>
      <Stack gap={2}>
        <Tag tone={tone}>{label}</Tag>
        <div style={{ border: '1px solid var(--ui-color-border)', borderRadius: 'var(--ui-radius-card)', padding: 'var(--ui-space-4)', background: 'var(--ui-color-surface)' }}>{content}</div>
      </Stack>
    </div>
  );
  return (
    <Stack gap={4}>
      <div>
        <h2 style={{ margin: 0, fontSize: 'var(--ui-font-size-lg)' }}>{id} {title}</h2>
        <p style={{ margin: 'var(--ui-space-1) 0 0', color: 'var(--ui-color-text-secondary)' }}>{level} · {why}</p>
      </div>
      <Stack direction="row" gap={6}>{panel('这样做', 'success', good)}{panel('不要这样', 'danger', bad)}</Stack>
    </Stack>
  );
}

export default { title: 'UED 规则/规则正反例' };

export const UED01_颜色只用令牌 = () => (
  <Rule id="UED-01" title="颜色只用令牌" level="必须 · 自动检查" why="色值散在代码里，品牌改色时改不全"
    good={<Button variant="primary">提交审批</Button>}
    bad={<button style={{ background: '#1a73e8', color: '#fff', border: 0, padding: '8px 16px' }}>提交审批</button>} />
);

export const UED02_尺寸只用令牌 = () => (
  <Rule id="UED-02" title="尺寸只用令牌" level="必须 · 自动检查" why="间距只有六档，AI 自己编的 13px、18px 最难发现"
    good={<Stack gap={3}><FormField label="金额（元）"><Input /></FormField><FormField label="用途说明"><Input /></FormField></Stack>}
    bad={<div><div style={{ marginBottom: '7px' }}>金额（元）</div><Input /><div style={{ margin: '18px 0 5px', fontSize: '13px' }}>用途说明</div><Input /></div>} />
);

export const UED03_页面只用标准组件 = () => (
  <Rule id="UED-03" title="页面只用标准组件" level="必须 · 自动检查" why="状态、无障碍、交互都做在组件里，绕过组件就全丢了"
    good={<Stack direction="row" gap={2}><Button>存为草稿</Button><Button disabled>禁用</Button></Stack>}
    bad={<Stack direction="row" gap={2}><button>存为草稿</button><button disabled>禁用</button></Stack>} />
);

export const UED04_危险操作要二次确认 = () => (
  <Rule id="UED-04" title="危险操作要二次确认" level="必须 · 自动检查" why="误删报销单要找财务手工恢复。两边的按钮各点一下试试"
    good={<Button variant="danger" confirm="将删除 1 张已驳回的报销单，删除后不能恢复。" confirmOkText="删除">删除</Button>}
    bad={<Button variant="danger" onClick={() => alert('已删除，不能恢复')}>删除</Button>} />
);

const cols = [{ key: 'id', title: '单号' }, { key: 'amount', title: '金额（元）', type: 'money' }];
export const UED05_表格要有空状态 = () => (
  <Rule id="UED-05" title="表格要有空状态" level="必须 · 自动检查" why="空白表格分不清是没数据、加载失败还是筛选太严"
    good={<Table columns={cols} data={[]} empty={{ title: '没有符合条件的报销单', description: '换个关键词再试，或新建报销单' }} />}
    bad={<Table columns={cols} data={[]} />} />
);

export const UED06_弹窗要有标题和动作文案 = () => (
  <Rule id="UED-06" title="弹窗要有标题和动作文案" level="必须 · 自动检查" why="用户只看标题和按钮"
    good={<Modal open inline title="提交审批？" okText="提交审批" onOk={() => {}} onCancel={() => {}}>提交后不能再修改。</Modal>}
    bad={<Modal open inline title="提示" okText="确定" onOk={() => {}} onCancel={() => {}}>是否继续？</Modal>} />
);

export const UED07_一个区域最多一个主按钮 = () => (
  <Rule id="UED-07" title="一个区域最多一个主按钮" level="必须 · AI 审查" why="两个主按钮，用户不知道该点哪个"
    good={<Stack direction="row" gap={2} justify="end"><Button>存为草稿</Button><Button variant="primary">提交审批</Button></Stack>}
    bad={<Stack direction="row" gap={2} justify="end"><Button variant="primary">存为草稿</Button><Button variant="primary">提交审批</Button></Stack>} />
);

export const UED08_金额格式 = () => (
  <Rule id="UED-08" title="金额右对齐、两位小数、千分位" level="必须 · 自动检查" why="对账时要上下对齐比大小"
    good={<Table columns={cols} data={[{ id: 'BX-0142', amount: 3280.5 }, { id: 'BX-0141', amount: 12800 }]} empty={{ title: '无' }} />}
    bad={<Table columns={[{ key: 'id', title: '单号' }, { key: 'amount', title: '金额' }]} data={[{ id: 'BX-0142', amount: 3280.5 }, { id: 'BX-0141', amount: 12800 }]} empty={{ title: '无' }} />} />
);

export const UED09_状态不能只靠颜色 = () => (
  <Rule id="UED-09" title="状态不能只靠颜色表达" level="必须 · AI 审查" why="色觉障碍、打印、投影时分不出来"
    good={<Stack direction="row" gap={2}><Tag tone="success">已通过</Tag><Tag tone="danger">已驳回</Tag><Tag tone="warning">待补充</Tag></Stack>}
    bad={<Stack direction="row" gap={4}>{['var(--ui-color-success)', 'var(--ui-color-danger)', 'var(--ui-color-warning)'].map((c) => <span key={c} style={{ width: 'var(--ui-space-3)', height: 'var(--ui-space-3)', borderRadius: '50%', background: c }} />)}</Stack>} />
);

export const UED10_错误提示说清怎么改 = () => (
  <Rule id="UED-10" title="表单错误提示要说清怎么改" level="建议 · AI 审查" why="只说错了不说怎么改，用户会反复试"
    good={<FormField label="金额（元）" required error="单张报销单不能超过 50,000.00 元，请拆成多张提交"><Input defaultValue="62000" /></FormField>}
    bad={<FormField label="金额（元）" required error="格式错误"><Input defaultValue="62000" /></FormField>} />
);

export const UED11_点击区域足够大 = () => (
  <Rule id="UED-11" title="点击区域足够大" level="必须 · 自动检查 · 蒸馏自 WCAG、Material、Apple、Spectrum" why="点不准是触屏和高龄用户最常见的误操作"
    good={<Stack direction="row" gap={2}><Button>编辑</Button><Button variant="danger" confirm="删除后不能恢复。" confirmOkText="删除">删除</Button></Stack>}
    bad={<Stack direction="row" gap={1}><button style={{ fontSize: '11px', padding: '1px 4px' }}>编辑</button><button style={{ fontSize: '11px', padding: '1px 4px' }}>删除</button></Stack>} />
);

// 模拟一次约 1.5 秒的提交
function SubmitDemo({ withLoading }) {
  const [busy, setBusy] = useState(false);
  const [count, setCount] = useState(0);
  const submit = () => {
    if (withLoading) setBusy(true);
    setCount((c) => c + 1);
    setTimeout(() => setBusy(false), 1500);
  };
  return (
    <Stack gap={2}>
      <Stack direction="row"><Button variant="primary" loading={busy} onClick={submit}>提交审批</Button></Stack>
      <span style={{ color: 'var(--ui-color-text-secondary)' }}>已提交 {count} 次{count > 1 ? '：重复提交了' : ''}</span>
    </Stack>
  );
}
export const UED12_等待要有反馈 = () => (
  <Rule id="UED-12" title="等待要有反馈" level="必须 · AI 审查 · 蒸馏自 Nielsen Norman Group 响应时间研究" why="以为没点上就再点一次，报销单就重复提交了。两边都快速连点几下试试"
    good={<SubmitDemo withLoading />}
    bad={<SubmitDemo withLoading={false} />} />
);

export const 总览 = () => (
  <Card title="十二条规则怎么查">
    <p style={{ margin: 0 }}>标“自动检查”的 8 条由 npm run check 查，报错里带规则编号；标“AI 审查”的 4 条由第二个 AI 审，最后由人看截图、对照本站确认。规则全文、依据和出处见仓库里的 ued/README.md。</p>
  </Card>
);
