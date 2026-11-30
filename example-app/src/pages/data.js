// 虚构的报销单数据（业务说明见 business/报销系统.md）
export const STATUS = {
  draft: { tone: 'neutral', text: '草稿' },
  pending: { tone: 'info', text: '待审批' },
  returned: { tone: 'warning', text: '待补充' },
  approved: { tone: 'success', text: '已通过' },
  rejected: { tone: 'danger', text: '已驳回' },
  paid: { tone: 'success', text: '已付款' },
};

export const DEPARTMENTS = [
  { value: 'sales', label: '销售部' },
  { value: 'rd', label: '研发部' },
  { value: 'ops', label: '运营部' },
];

export const CATEGORIES = [
  { value: 'travel', label: '差旅' },
  { value: 'meal', label: '业务招待' },
  { value: 'office', label: '办公用品' },
  { value: 'training', label: '培训' },
];

export const EXPENSES = [
  { id: 'BX-2026-0142', applicant: '王晓', dept: '销售部', category: '差旅', amount: 3280.5, date: '2026-11-24', status: 'pending' },
  { id: 'BX-2026-0141', applicant: '李明', dept: '研发部', category: '培训', amount: 12800, date: '2026-11-22', status: 'approved' },
  { id: 'BX-2026-0139', applicant: '陈静', dept: '运营部', category: '业务招待', amount: 960, date: '2026-11-21', status: 'returned' },
  { id: 'BX-2026-0137', applicant: '赵磊', dept: '销售部', category: '差旅', amount: 5420.8, date: '2026-11-19', status: 'rejected' },
  { id: 'BX-2026-0133', applicant: '孙悦', dept: '研发部', category: '办公用品', amount: 368, date: '2026-11-15', status: 'paid' },
];
