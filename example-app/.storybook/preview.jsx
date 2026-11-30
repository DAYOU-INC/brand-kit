import '../src/components/components.css';

export default {
  parameters: {
    layout: 'padded',
    options: { storySort: { order: ['介绍', '基础样式', '组件', 'UED 规则', '页面示例'] } },
  },
  decorators: [(Story) => <div className="ui-root" style={{ padding: 'var(--ui-space-4)' }}><Story /></div>],
};
