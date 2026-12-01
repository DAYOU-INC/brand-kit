// 自动检查：按 ued/README.md 里标“自动检查”的规则查页面和组件，每条问题写明规则编号和出处
// 用法：npm run check                     查 src/pages（不含 legacy 反例）和 src/components
//       npm run check -- src/pages/legacy  查指定目录或文件（演示存量页面时用）
// 有问题时退出码为 1
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const RULES = {
  'UED-01': '颜色只用令牌',
  'UED-02': '尺寸只用令牌',
  'UED-03': '页面只用标准组件',
  'UED-04': '危险操作要二次确认',
  'UED-05': '表格要有空状态',
  'UED-06': '弹窗要有标题和动作文案',
  'UED-08': '金额列用 money 类型',
  // UED-11 点击区域足够大：在令牌里检查（scripts/build-tokens.mjs），见文件末尾
};

const args = process.argv.slice(2);
const targets = args.length ? args : ['src/pages', 'src/components'];
const files = [];
const collect = (p) => {
  const abs = join(ROOT, p);
  if (statSync(abs).isDirectory()) {
    for (const name of readdirSync(abs)) {
      const sub = join(p, name);
      if (!args.length && sub.split(sep).join('/') === 'src/pages/legacy') continue; // 反例目录默认不查
      collect(sub);
    }
  } else if (/\.(jsx|js|css)$/.test(p) && !/\.stories\.jsx?$/.test(p)) files.push(abs);
};
targets.forEach(collect);

const problems = [];
const add = (file, line, id, msg) => problems.push({ file: relative(ROOT, file).split(sep).join('/'), line, id, msg });
const lineOf = (text, index) => text.slice(0, index).split('\n').length;

// 取出一个 JSX 开始标签的全文（跳过 {} 里的箭头函数等）
const tagAt = (text, start) => {
  let depth = 0, quote = null;
  for (let i = start; i < text.length; i++) {
    const c = text[i];
    if (quote) { if (c === quote) quote = null; continue; }
    if (c === '"' || c === "'" || c === '`') quote = c;
    else if (c === '{') depth++;
    else if (c === '}') depth--;
    else if (c === '>' && depth === 0) return text.slice(start, i + 1);
  }
  return text.slice(start);
};

for (const file of files) {
  const text = readFileSync(file, 'utf8');
  const isPage = relative(ROOT, file).split(sep).join('/').startsWith('src/pages');
  const code = text.replace(/\/\*[\s\S]*?\*\//g, (m) => m.replace(/[^\n]/g, ' ')).replace(/\/\/.*$/gm, (m) => ' '.repeat(m.length));

  // UED-01 颜色：不能有色值（rgb(from var(...)) 这种从令牌派生的除外）
  for (const m of code.matchAll(/#[0-9a-fA-F]{3,8}\b|\b(?:rgba?|hsla?)\((?!from var)/g)) {
    add(file, lineOf(code, m.index), 'UED-01', `写死了颜色 ${m[0]}，改用 --ui-color-* 令牌`);
  }
  // UED-02 尺寸：不能写死 px（1px、2px 描边除外）
  for (const m of code.matchAll(/\b(\d+(?:\.\d+)?)px\b/g)) {
    if (['1', '2'].includes(m[1])) continue;
    add(file, lineOf(code, m.index), 'UED-02', `写死了尺寸 ${m[0]}，改用 --ui-space-*、--ui-font-size-*、--ui-size-* 令牌`);
  }
  if (!isPage || !file.endsWith('.jsx')) continue;

  // UED-03 页面里不用原生控件
  for (const m of code.matchAll(/<(button|input|select|textarea|table)\b/g)) {
    const map = { button: 'Button', input: 'Input', select: 'Select', textarea: 'Input multiline', table: 'Table' };
    add(file, lineOf(code, m.index), 'UED-03', `用了原生 <${m[1]}>，改用标准组件 ${map[m[1]]}`);
  }
  // UED-04 危险操作：Button variant="danger" 必须带 confirm；原生按钮文字是删除、驳回之类也算
  for (const m of code.matchAll(/<Button\b/g)) {
    const tag = tagAt(code, m.index);
    if (/variant=["']danger["']/.test(tag) && !/\bconfirm=/.test(tag)) add(file, lineOf(code, m.index), 'UED-04', '危险按钮没有 confirm，点了会直接执行');
  }
  for (const m of code.matchAll(/<button\b/g)) {
    const tag = tagAt(code, m.index);
    const label = code.slice(m.index + tag.length).match(/^\s*(删除|驳回|作废|清空)/);
    if (label) add(file, lineOf(code, m.index), 'UED-04', `“${label[1]}”点了直接执行，没有二次确认`);
  }
  // UED-05 表格空状态
  for (const m of code.matchAll(/<Table\b/g)) {
    if (!/\bempty=/.test(tagAt(code, m.index))) add(file, lineOf(code, m.index), 'UED-05', '表格没有 empty，没数据时页面是空白');
  }
  // UED-06 弹窗标题和按钮文案
  for (const m of code.matchAll(/<Modal\b/g)) {
    const tag = tagAt(code, m.index);
    if (!/\btitle=/.test(tag)) add(file, lineOf(code, m.index), 'UED-06', '弹窗没有标题');
    const ok = tag.match(/okText=["']([^"']*)["']/);
    if (!/\bokText=/.test(tag)) add(file, lineOf(code, m.index), 'UED-06', '弹窗没有 okText');
    else if (ok && /^(确定|确认|OK|好的?)$/i.test(ok[1])) add(file, lineOf(code, m.index), 'UED-06', `按钮文案“${ok[1]}”没说清动作，写成“删除”“提交审批”这样的动词`);
  }
  // UED-08 金额列
  for (const m of code.matchAll(/title:\s*['"][^'"]*金额[^'"]*['"][^}]*}/g)) {
    if (!/type:\s*['"]money['"]/.test(m[0])) add(file, lineOf(code, m.index), 'UED-08', '金额列没有 type: \'money\'，不会右对齐、两位小数、千分位');
  }
  if (/<td[^>]*>\s*\{[^}]*amount[^}]*\}/.test(code)) {
    const i = code.search(/<td[^>]*>\s*\{[^}]*amount[^}]*\}/);
    add(file, lineOf(code, i), 'UED-08', '金额直接输出原始数字，没有两位小数和千分位');
  }
}

// 令牌生成文件要是最新的
// 令牌检查：生成文件是最新的，各主题对比度、控件高度（UED-11）达标
let tokensOk = true, tokensMsg = '';
try { execFileSync(process.execPath, [join(ROOT, 'scripts/build-tokens.mjs'), '--check'], { stdio: 'pipe' }); }
catch (e) { tokensOk = false; tokensMsg = String(e.stderr || e.message).trim(); }

problems.sort((a, b) => a.file.localeCompare(b.file) || a.line - b.line);
for (const p of problems) console.log(`${p.file}:${p.line}  ${p.id} ${RULES[p.id]}：${p.msg}`);
const byFile = Object.groupBy(problems, (p) => p.file);
console.log(`\n检查了 ${files.length} 个文件，${problems.length} 个问题${problems.length ? '：' : '。'}`);
for (const [f, list] of Object.entries(byFile)) {
  const ids = Object.entries(Object.groupBy(list, (p) => p.id)).map(([id, l]) => `${id}×${l.length}`).join('，');
  console.log(`  ${f}：${list.length} 个（${ids}）`);
}
if (!tokensOk) console.log(`令牌检查没通过（含 UED-11 点击区域、文字对比度）：\n${tokensMsg}`);
console.log('规则全文和出处见 ued/README.md；标“AI 审查”的规则不在这里查，按 AGENTS.md 交给 AI 和人审。');
process.exit(problems.length || !tokensOk ? 1 : 0);
