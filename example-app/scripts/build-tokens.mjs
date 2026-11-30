// 由 tokens/ui-tokens.json 生成 build/ui-variables.css；--check 只检查生成文件是不是最新的
// 品牌令牌引用 {acme.a.b} 生成为 var(--acme-a-b)，取自 ../example/build/acme/variables.css
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const SRC = `${ROOT}tokens/ui-tokens.json`;
const OUT = `${ROOT}build/ui-variables.css`;
const BRAND_CSS = `${ROOT}../example/build/acme/variables.css`;

const tokens = JSON.parse(readFileSync(SRC, 'utf8'));
const brandVars = new Set([...readFileSync(BRAND_CSS, 'utf8').matchAll(/(--acme-[\w-]+):/g)].map((m) => m[1]));

const lines = [];
const errors = [];
const walk = (node, path) => {
  for (const [k, v] of Object.entries(node)) {
    if (k.startsWith('$')) continue;
    if (v && typeof v === 'object' && 'value' in v) {
      const name = `--ui-${[...path, k].join('-')}`;
      let value = String(v.value);
      value = value.replace(/\{acme\.([\w.-]+)\}/g, (_, ref) => {
        const brand = `--acme-${ref.replaceAll('.', '-')}`;
        if (!brandVars.has(brand)) errors.push(`${name} 引用的品牌令牌 ${brand} 不存在`);
        return `var(${brand})`;
      });
      if (!v.description) errors.push(`${name} 缺少 description`);
      lines.push(`  /* ${v.description} */`, `  ${name}: ${value};`);
    } else if (v && typeof v === 'object') walk(v, [...path, k]);
  }
};
walk(tokens, []);
if (errors.length) { console.error(errors.join('\n')); process.exit(1); }

const css = `/* Acme 后台 UI 令牌：由 tokens/ui-tokens.json 生成，不要手改。先引入 ../example/build/acme/variables.css */\n\n:root {\n${lines.join('\n')}\n}\n`;
if (process.argv.includes('--check')) {
  let old = '';
  try { old = readFileSync(OUT, 'utf8'); } catch {}
  if (old !== css) { console.error('build/ui-variables.css 不是最新的，运行 npm run tokens'); process.exit(1); }
  console.log('UI 令牌生成文件是最新的');
} else {
  mkdirSync(`${ROOT}build`, { recursive: true });
  writeFileSync(OUT, css);
  console.log(`已生成 build/ui-variables.css（${lines.length / 2} 个令牌）`);
}
