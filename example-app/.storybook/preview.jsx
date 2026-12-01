import '../src/components/components.css';

// 顶部工具栏的“主题”切换：同一套组件和规则，只换令牌
export default {
  globalTypes: {
    theme: {
      description: '主题',
      toolbar: {
        title: '主题',
        icon: 'paintbrush',
        items: [
          { value: 'default', title: '标准' },
          { value: 'bright', title: '明快' },
          { value: 'serious', title: '严肃' },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { theme: 'default' },
  parameters: {
    layout: 'padded',
    options: { storySort: { order: ['介绍', '主题', '基础样式', '组件', 'UED 规则', ['经验蒸馏', '复核要求和经验', '存量页面改造', '规则正反例'], '页面示例'] } },
  },
  decorators: [
    (Story, { globals }) => (
      <div data-theme={globals.theme} className="ui-root" style={{ padding: 'var(--ui-space-4)', minHeight: '100vh' }}>
        <Story />
      </div>
    ),
  ],
};
