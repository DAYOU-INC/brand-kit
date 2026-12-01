// 截出全部示范页面和关键交互状态，交给人看（验收时人看截图，不读代码）
// 先在另一个终端 npm run dev；用本机 Chrome，不用另外下载浏览器
// 用法：npm run shots                 截到 demo/shots/
//       BASE_URL=http://127.0.0.1:4173 npm run shots   截 npm run preview 的结果
import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const BASE = process.env.BASE_URL || 'http://localhost:5173';
const OUT = fileURLToPath(new URL('../demo/shots/', import.meta.url));
mkdirSync(OUT, { recursive: true });

// 每个页面：默认状态，再加上要人确认的交互状态
const SHOTS = [
  { name: 'A-报销单列表', path: '/expenses' },
  { name: 'A-报销单列表-删除确认', path: '/expenses', act: (p) => p.getByRole('button', { name: '删除已驳回' }).click() },
  { name: 'A-报销单列表-空状态', path: '/expenses', act: (p) => p.getByLabel('单号或申请人').fill('不存在的单号') },
  { name: 'B-新建报销单', path: '/expenses/new' },
  { name: 'B-新建报销单-校验错误', path: '/expenses/new', act: async (p) => { await p.getByLabel('金额（元）').fill('62000'); await p.getByRole('button', { name: '提交审批' }).click(); } },
  { name: 'A-报销单列表-明快主题', path: '/expenses', theme: 'bright' },
  { name: 'A-报销单列表-严肃主题', path: '/expenses', theme: 'serious' },
  { name: 'B-新建报销单-严肃主题-校验错误', path: '/expenses/new', theme: 'serious', act: async (p) => { await p.getByLabel('金额（元）').fill('62000'); await p.getByRole('button', { name: '提交审批' }).click(); } },
  { name: 'C-旧页面', path: '/legacy/before' },
  { name: 'C-换皮后', path: '/legacy/reskin' },
  { name: 'C-重建后', path: '/legacy/rebuild' },
];

const browser = await chromium.launch({ channel: process.env.CHROME_CHANNEL || 'chrome' });
const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
for (const s of SHOTS) {
  await page.goto(`${BASE}/${s.theme ? `?theme=${s.theme}` : ''}#${s.path}`, { waitUntil: 'networkidle' });
  if (s.act) await s.act(page);
  await page.waitForTimeout(200);
  await page.screenshot({ path: `${OUT}${s.name}.png`, fullPage: true });
  console.log(`已截图 demo/shots/${s.name}.png`);
}
await browser.close();
