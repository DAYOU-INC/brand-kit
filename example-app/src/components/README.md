# Acme 后台组件清单

给 AI 和开发看的组件清单。每个组件长什么样、各种状态，打开规范展示站（`npm run storybook`）看实物；代码里每个组件开头的注释和这里一致。

所有组件从 `src/components/index.js` 引入：

```js
import { Page, PageHeader, Card, Stack, Button, Modal, FormField, Input, Select, Tag, Alert, Table } from '../components/index.js';
```

| 组件 | 用在哪里 | 关键参数 | 不要这样用 |
|---|---|---|---|
| `Page` | 每个页面最外层 | — | 页面里再套一层自己的边距 |
| `PageHeader` | 页面标题区，每页一个 | `title`、`description`、`actions` | `actions` 里放两个主按钮（UED-07） |
| `Card` | 一组相关内容：筛选条件、表单的一节 | `title` | 卡片套卡片 |
| `Stack` | 所有排版：纵向或横向排列 | `direction`（column、row）、`gap`（1、2、3、4、6、8）、`justify`（end、between） | 写 margin、padding 调间距（UED-02） |
| `Button` | 所有按钮 | `variant`（primary、default、danger、text）、`loading`、`disabled`、`confirm`、`confirmTitle`、`confirmOkText` | 危险按钮不带 `confirm`（UED-04）；用原生 `<button>`（UED-03） |
| `Modal` | 需要用户确认或补充信息 | `open`、`title`、`okText`、`danger`、`onOk`、`onCancel` | `okText` 写“确定”（UED-06）；只是提示结果时用弹窗（用 `Alert`） |
| `FormField` | 每个表单项的外框 | `label`、`required`、`help`、`error` | 错误提示写“格式错误”（UED-10） |
| `Input` | 单行、多行输入 | `multiline`，其他同原生 input | 不放在 `FormField` 里 |
| `Select` | 选项固定、少于 20 个的选择 | `options`（`[{ value, label }]`）、`placeholder` | 选项很多时（用搜索，本示例未提供） |
| `Tag` | 状态 | `tone`（neutral、info、success、warning、danger） | 只用一个色点表示状态（UED-09） |
| `Alert` | 页面内的结果和提示 | `type`（info、success、warning、error）、`title` | 用 `alert()` 弹浏览器原生提示 |
| `Table` | 列表数据 | `columns`（`type`：text、money、status）、`data`、`empty` | 不传 `empty`（UED-05）；金额列不写 `type: 'money'`（UED-08） |

## 状态

| 组件 | 必须有的状态 |
|---|---|
| `Button` | 默认、悬停、键盘聚焦、禁用、加载 |
| `Input`、`Select` | 默认、聚焦、出错、禁用 |
| `Table` | 有数据、没数据（空状态）、行悬停 |
| `Modal` | 普通、危险操作 |

缺组件时不要在页面里自己拼，按 [ued/README.md](../../ued/README.md) 最后一节提出来，评审后加进组件库。
