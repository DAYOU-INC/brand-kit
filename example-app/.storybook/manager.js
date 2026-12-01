// 展示站界面：默认收起底部的开发面板（Controls、Actions），给设计和产品看时更干净
import { addons } from 'storybook/manager-api';

// 侧栏不把有子页面的栏目单独提成分组标题，保持“介绍、主题、基础样式、组件、UED 规则、页面示例”的顺序
addons.setConfig({ showPanel: false, sidebar: { showRoots: false } });
