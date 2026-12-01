# 给 AI 的入口说明（Acme 后台）

你在一个示例知识库里：虚构的 Acme 报销后台。先判断你是哪种角色：

- **在项目里用规范出页面**：读“一、先读什么”，再按场景做，做完按“三、交付前自检”。
- **维护规范本身**（改令牌、组件、规则）：读“四、维护规范”。

## 一、先读什么

按顺序读，读完再动手：

1. [business/报销系统.md](business/报销系统.md)：业务场景、角色、流程、状态、术语。页面上的文字和流程以它为准。
2. [src/components/README.md](src/components/README.md)：有哪些组件、参数、不要怎么用。
3. [ued/README.md](ued/README.md)：UED 规则，十二条，每条有编号；UED-11、UED-12 是从公开设计体系蒸馏的。
4. [tokens/ui-tokens.json](tokens/ui-tokens.json)：颜色、间距、字号等令牌。

主题：系统用哪个主题（标准、明快、严肃）由设计负责人定，见 [ued/主题.md](ued/主题.md)。页面代码不因主题改变；不要在页面里按主题写不同的样式。

四条底线：

- 只用组件库里的组件和令牌。需要的组件或令牌没有，**停下来说“库里没有 X”**，列出你建议怎么加，交给人决定；不要自己拼一个，也不要编一个令牌名。
- 业务说明里没写的规则（金额上限、审批层级、状态名），不要自己编；不确定就问。
- 说明你的做法时写出处：依据哪条规则（如 UED-04）、哪个组件、业务说明哪一节。
- 页面文件放在 `src/pages/`，在 `src/main.jsx` 的 `ROUTES` 里加一项，方便截图和人看。

## 二、按场景做

### 场景 A：新页面，直接生成

适合简单页面，比如列表、详情。

1. 从需求里找出：哪个角色、在哪一步、要看什么、要做什么。对照业务说明确认。
2. 用 `Page` + `PageHeader` 起页面，用 `Stack` 排版，用标准组件填内容。
3. 列表必须有筛选（如果数据会超过一屏）、空状态、状态标签；危险操作带二次确认。
4. 参考结果：[src/pages/ExpenseList.jsx](src/pages/ExpenseList.jsx)。

### 场景 B：设计师先画线框，你套规范

适合复杂页面。设计师给线框图或截图，定了结构和字段。

1. 线框里的结构、字段、顺序照线框来，不自己调整；有冲突（比如线框里有两个主按钮）列出来问设计师。
2. 把线框里的每个元素换成对应组件：输入框换 `FormField` + `Input`，按钮换 `Button`，并补齐线框里没画的状态：必填标记、说明、错误提示、加载、成功反馈。
3. 校验规则和错误文案从业务说明里来。
4. 参考：线框 [demo/线框图-新建报销单.svg](demo/线框图-新建报销单.svg) → 结果 [src/pages/ExpenseForm.jsx](src/pages/ExpenseForm.jsx)。

### 场景 C：存量页面改造

1.0 规范之前写的页面，如 [src/pages/legacy/OldExpenseList.jsx](src/pages/legacy/OldExpenseList.jsx)。

1. **先盘点，不先改**：运行 `npm run check -- <文件>`，再按 ued/README.md 里标“AI 审查”的规则看一遍，列出改造清单：哪些问题、各属于哪条规则、换皮能不能解决。
2. 按人选的路线改：
   - **换皮**：只改样式，把写死的颜色、尺寸换成令牌，结构和交互不动。参考 [src/pages/legacy/ReskinnedExpenseList.jsx](src/pages/legacy/ReskinnedExpenseList.jsx)。换皮解决不了原生控件、缺确认、状态只有颜色这类问题，要在清单里写明。
   - **重建**：用标准组件重写页面，功能和字段和原页面一致。参考 [src/pages/ExpenseList.jsx](src/pages/ExpenseList.jsx)。
3. 改完再跑检查，把改造前后的问题数写进说明。

## 三、交付前自检

完整的复核要求和常见错误见 [ued/复核要求和经验.md](ued/复核要求和经验.md)；存量页面按 [ued/存量页面改造.md](ued/存量页面改造.md) 的五步做。

1. `npm run check`：必须 0 个问题。
2. 自己按“AI 审查”的四条规则（UED-07、UED-09、UED-10、UED-12）逐条过一遍，写下每条的结论和依据。
3. `npm run shots`（先在另一个终端 `npm run dev`）：截出全部页面和交互状态，放在 `demo/shots/`，交给人看。
4. 告诉人：做了什么、依据哪些规则、哪些地方库里没有需要决定。

交付后通常还有第二个 AI 独立审查（提示词见 [demo/提示词.md](demo/提示词.md)），最后由人看截图、对照规范展示站确认。

## 四、维护规范

- 令牌：只改 [tokens/ui-tokens.json](tokens/ui-tokens.json) 或 `tokens/themes/` 里的主题文件，然后 `npm run tokens`（会检查各主题的对比度）；品牌色等品牌令牌在上一级的 [example/acme/tokens.json](../example/acme/tokens.json)，改完在 brand-kit 根目录运行 `node src/cli.mjs build --root example`。
- 组件：改 `src/components/`，同时改组件开头的注释、[组件清单](src/components/README.md) 和对应的 stories。
- 规则：按 [ued/README.md](ued/README.md) 最后一节做；能自动检查的同时改 `scripts/check-ui.mjs`。
- 每次改动在 [CHANGELOG.md](CHANGELOG.md) 记一笔，`npm run check` 通过再提交。
