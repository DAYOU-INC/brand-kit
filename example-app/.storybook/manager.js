// 展示站界面：默认收起底部的开发面板（Controls、Actions），给设计和产品看时更干净
import { addons } from 'storybook/manager-api';

addons.setConfig({ showPanel: false });
