// 基础样式：直接读令牌文件渲染，令牌改了这里自动变；跟着顶部工具栏的“主题”切换
import tokens from '../../tokens/ui-tokens.json';
import bright from '../../tokens/themes/bright.json';
import serious from '../../tokens/themes/serious.json';

const THEMES = { bright, serious };

const flat = (node, path = []) => Object.entries(node).flatMap(([k, v]) => {
  if (k.startsWith('$')) return [];
  if (v && typeof v === 'object' && 'value' in v) return [{ name: `--ui-${[...path, k].join('-')}`, value: v.value, description: v.description }];
  return v && typeof v === 'object' ? flat(v, [...path, k]) : [];
});

const cell = { padding: 'var(--ui-space-2) var(--ui-space-3)', borderBottom: '1px solid var(--ui-color-border)', verticalAlign: 'middle', textAlign: 'left' };
const code = { fontFamily: 'Consolas, monospace', fontSize: 'var(--ui-font-size-sm)' };

function TokenTable({ group, preview, theme }) {
  const overrides = new Map(flat(THEMES[theme]?.[group] ?? {}, [group]).map((t) => [t.name, t]));
  const rows = flat(tokens[group], [group]).map((t) => overrides.get(t.name) ? { ...overrides.get(t.name), changed: true } : t);
  return (
    <table style={{ borderCollapse: 'collapse', width: '100%', background: 'var(--ui-color-surface)' }}>
      <thead><tr><th style={cell}>样子</th><th style={cell}>令牌</th><th style={cell}>值</th><th style={cell}>什么时候用</th></tr></thead>
      <tbody>
        {rows.map((t) => (
          <tr key={t.name}>
            <td style={cell}>{preview(t)}</td>
            <td style={{ ...cell, ...code }}>{t.name}</td>
            <td style={{ ...cell, ...code, fontWeight: t.changed ? 600 : undefined }}>{t.value}{t.changed ? '（本主题）' : ''}</td>
            <td style={cell}>{t.description}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default { title: '基础样式' };

export const 颜色 = (_, { globals }) => <TokenTable theme={globals.theme} group="color" preview={(t) => <div style={{ width: 'var(--ui-space-8)', height: 'var(--ui-space-8)', borderRadius: 'var(--ui-radius-control)', background: `var(${t.name})`, border: '1px solid var(--ui-color-border)' }} />} />;
export const 间距 = (_, { globals }) => <TokenTable theme={globals.theme} group="space" preview={(t) => <div style={{ width: `var(${t.name})`, height: 'var(--ui-space-4)', background: 'var(--ui-color-primary)' }} />} />;
export const 字号 = (_, { globals }) => <TokenTable theme={globals.theme} group="font" preview={(t) => (t.name.includes('size') ? <span style={{ fontSize: `var(${t.name})` }}>报销单 1,280.00</span> : <span>系统字体</span>)} />;
export const 圆角和尺寸 = (_, { globals }) => (
  <div style={{ display: 'grid', gap: 'var(--ui-space-6)' }}>
    <TokenTable theme={globals.theme} group="radius" preview={(t) => <div style={{ width: 'var(--ui-space-8)', height: 'var(--ui-space-8)', borderRadius: `var(${t.name})`, border: '2px solid var(--ui-color-primary)' }} />} />
    <TokenTable theme={globals.theme} group="size" preview={(t) => <div style={{ width: 'var(--ui-space-2)', height: `min(var(${t.name}), var(--ui-size-row))`, background: 'var(--ui-color-primary)' }} />} />
  </div>
);
