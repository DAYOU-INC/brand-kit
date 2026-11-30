// 规范展示站：从组件代码和 stories 自动生成
export default {
  stories: ['../src/**/*.mdx', '../src/**/*.stories.@(js|jsx)'],
  addons: ['@storybook/addon-docs'],
  framework: { name: '@storybook/react-vite', options: {} },
  core: { disableTelemetry: true },
  viteFinal: async (config) => ({ ...config, server: { ...config.server, fs: { allow: ['..'] } } }),
};
