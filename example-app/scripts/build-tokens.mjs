// 由 tokens/ui-tokens.json（标准主题）和 tokens/themes/*.json（其他主题）生成：
//   build/ui-variables.css  标准主题写在 :root，其他主题写在 [data-theme="<文件名>"]
//   build/ui-contrast.md    每个主题的文字对比度表（低于 4.5:1 报错）和控件高度表（UED-11，触屏主题低于 44px、其他低于 32px 报错）
// --check 只检查生成文件是不是最新的
// 品牌令牌引用 {acme.a.b} 生成为 var(--acme-a-b)，取自 ../example/build/acme/variables.css
import { readFileSync, writeFileSync, mkdirSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const OUT_CSS = `${ROOT}build/ui-variables.css`;
const OUT_MD = `${ROOT}build/ui-contrast.md`;
const brandCss = readFileSync(`${ROOT}../example/build/acme/variables.css`, 'utf8');
const brand = new Map([...brandCss.matchAll(/(--acme-[\w-]+):\s*([^;]+);/g)].map((m) => [m[1], m[2].trim()]));

const errors = [];
const flat = (node, path = []) => Object.entries(node).flatMap(([k, v]) => {
  if (k.startsWith('$')) return [];
  if (v && typeof v === 'object' && 'value' in v) return [[`--ui-${[...path, k].join('-')}`, v]];
  return v && typeof v === 'object' ? flat(v, [...path, k]) : [];
});

const base = JSON.parse(readFileSync(`${ROOT}tokens/ui-tokens.json`, 'utf8'));
const themes = [{ id: 'default', name: '标准', description: base.$description, tokens: new Map(flat(base)) }];
for (const file of readdirSync(`${ROOT}tokens/themes`).filter((f) => f.endsWith('.json')).sort()) {
  const json = JSON.parse(readFileSync(`${ROOT}tokens/themes/${file}`, 'utf8'));
  const id = file.replace(/\.json$/, '');
  const tokens = new Map(flat(json));
  for (const name of tokens.keys()) if (!themes[0].tokens.has(name)) errors.push(`主题 ${id} 的 ${name} 在标准主题里没有，主题只能覆盖已有令牌`);
  if (!json.$name) errors.push(`主题 ${id} 缺少 $name`);
  themes.push({ id, name: json.$name, description: json.$description, touch: json.$touch === true, tokens });
}

// 令牌值写进 CSS：品牌引用换成 var()
// {ui.a.b} 指向本文件里的其他令牌，生成为 var(--ui-a-b)
const cssValue = (name, v) => String(v.value).replace(/\{acme\.([\w.-]+)\}/g, (_, ref) => {
  const b = `--acme-${ref.replaceAll('.', '-')}`;
  if (!brand.has(b)) errors.push(`${name} 引用的品牌令牌 ${b} 不存在`);
  return `var(${b})`;
}).replace(/\{ui\.([\w.-]+)\}/g, (_, ref) => {
  const u = `--ui-${ref.replaceAll('.', '-')}`;
  if (!themes[0].tokens.has(u)) errors.push(`${name} 引用的令牌 ${u} 不存在`);
  return `var(${u})`;
});
// 引用了其他 UI 令牌的派生令牌（如主色悬停色），CSS 变量在声明处就算好了，主题里要重新声明一遍才会跟着变
const derived = [...themes[0].tokens].filter(([, v]) => /\{ui\./.test(String(v.value)));
const block = (selector, tokens) => {
  const lines = [];
  for (const [name, v] of tokens) {
    if (!v.description) errors.push(`${name} 缺少 description`);
    lines.push(`  /* ${v.description} */`, `  ${name}: ${cssValue(name, v)};`);
  }
  return `${selector} {\n${lines.join('\n')}\n}\n`;
};

// 对比度：把主题里的颜色解析成 #RRGGBB（color-mix 等算不出来的跳过）
const hexOf = (theme, name) => {
  const v = (theme.tokens.get(name) ?? themes[0].tokens.get(name))?.value;
  const m = String(v).match(/^\{acme\.([\w.-]+)\}$/);
  const raw = m ? brand.get(`--acme-${m[1].replaceAll('.', '-')}`) : v;
  return /^#[0-9a-fA-F]{6}$/.test(raw) ? raw.toLowerCase() : null;
};
const ratio = (a, b) => {
  const lum = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4))
    .reduce((s, c, i) => s + c * [0.2126, 0.7152, 0.0722][i], 0);
  const [l1, l2] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (l1 + 0.05) / (l2 + 0.05);
};
const PAIRS = [
  ['surface', 'primary', '主按钮文字'],
  ['primary', 'surface', '文字按钮、链接'],
  ['text', 'surface', '正文'],
  ['text', 'bg', '页面底色上的正文'],
  ['text-secondary', 'surface', '说明文字'],
  ['text-secondary', 'bg', '表头、页面说明'],
  ['danger', 'surface', '危险按钮文字、错误提示'],
  ['success', 'success-soft', '“已通过”标签'],
  ['warning', 'warning-soft', '“待补充”标签'],
  ['danger', 'danger-soft', '“已驳回”标签'],
  ['info', 'info-soft', '“待审批”标签'],
];
const MIN = 4.5;
const md = ['# Acme 后台各主题的自动检查结果', '', '由 `npm run tokens` 生成，不要手改。任何一项不达标，生成就失败。', '', '## 文字对比度', '', '每一组都要 ≥ 4.5:1（WCAG 2.2 AA 正文）。', ''];
md.push(`| 用在哪里 | 文字 / 底色 | ${themes.map((t) => t.name).join(' | ')} |`, `|---|---|${themes.map(() => '---').join('|')}|`);
for (const [fg, bg, use] of PAIRS) {
  const cells = themes.map((t) => {
    const a = hexOf(t, `--ui-color-${fg}`), b = hexOf(t, `--ui-color-${bg}`);
    if (!a || !b) { errors.push(`主题 ${t.id}：${fg} 或 ${bg} 不是 #RRGGBB，算不了对比度`); return '—'; }
    const r = ratio(a, b);
    if (r < MIN) errors.push(`主题 ${t.id}：${use}（${fg} ${a} 在 ${bg} ${b} 上）只有 ${r.toFixed(2)}:1，要 ≥ ${MIN}:1`);
    return `${r.toFixed(2)}:1`;
  });
  md.push(`| ${use} | ${fg} / ${bg} | ${cells.join(' | ')} |`);
}

// UED-11 点击区域：控件高度按主题检查
const MIN_PX = { touch: 44, pointer: 32 };
const px = (t, name) => parseFloat(String((t.tokens.get(name) ?? themes[0].tokens.get(name))?.value));
md.push('', '## 控件高度（UED-11 点击区域足够大）', '', '触屏主题（令牌文件里 `$touch: true`）不低于 44px，其他主题不低于 32px；WCAG 2.2 第 2.5.8 条的底线是 24px。', '');
md.push(`| 令牌 | ${themes.map((t) => t.name).join(' | ')} |`, `|---|${themes.map(() => '---').join('|')}|`);
md.push(`| --ui-size-control | ${themes.map((t) => {
  const v = px(t, '--ui-size-control'), min = t.touch ? MIN_PX.touch : MIN_PX.pointer;
  if (!(v >= min)) errors.push(`主题 ${t.id}：控件高度 ${v}px 低于 ${min}px（UED-11 点击区域足够大）`);
  return `${v}px（要求 ≥ ${min}px）`;
}).join(' | ')} |`);

const css = [
  '/* Acme 后台 UI 令牌：由 tokens/ui-tokens.json 和 tokens/themes/*.json 生成，不要手改。先引入 ../example/build/acme/variables.css */',
  '/* 标准主题写在 :root（嵌在其他主题里时用 data-theme="default" 切回）；其他主题给外层元素加 data-theme="<主题>" 生效，只覆盖不同的令牌 */',
  '',
  block(':root,\n[data-theme="default"]', themes[0].tokens),
  ...themes.slice(1).map((t) => `/* 主题：${t.name}。${t.description} */\n${block(`[data-theme="${t.id}"]`, new Map([...t.tokens, ...derived.filter(([n]) => !t.tokens.has(n))]))}`),
].join('\n');
const mdText = `${md.join('\n')}\n`;

if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
if (process.argv.includes('--check')) {
  const read = (p) => { try { return readFileSync(p, 'utf8'); } catch { return ''; } };
  if (read(OUT_CSS) !== css || read(OUT_MD) !== mdText) { console.error('build/ 里的令牌生成文件不是最新的，运行 npm run tokens'); process.exit(1); }
  console.log('UI 令牌生成文件是最新的');
} else {
  mkdirSync(`${ROOT}build`, { recursive: true });
  writeFileSync(OUT_CSS, css);
  writeFileSync(OUT_MD, mdText);
  console.log(`已生成 build/ui-variables.css（标准主题 ${themes[0].tokens.size} 个令牌，另有 ${themes.slice(1).map((t) => `${t.name} ${t.tokens.size} 个`).join('、')}）和 build/ui-contrast.md`);
}
