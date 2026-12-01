# 示例：Acme 后台（组件、UED 规则、业务信息）

> Acme 和它的报销系统都是虚构的。

[`example/`](../example/README.md) 演示的是品牌规范：颜色、字体、logo。这个示例往下走一步，演示**一条业务线的后台系统**怎么把规范交给 AI 和人一起用：

- 在品牌令牌之上加一层后台界面的 **UI 令牌**；
- 一套只读令牌的**组件代码**；
- 每条都有编号和出处的 **UED 规则**，能程序判断的由脚本**自动检查**；
- **业务说明**，让 AI 知道页面在讲什么业务；
- 从代码自动生成的**规范展示站**，给不读代码的人看；
- 一份 **AI 入口说明**，按场景写清怎么用。

数值和规则的依据仍然按 [docs/方法论.md](../docs/方法论.md)：来自设计提供的素材（这里是虚构的“Acme 后台设计稿”和评审记录）；组件代码、展示站都是由规范生成的产物，不是依据。

## 一个库，三种形式

| 内容 | 给 AI 读 | 给人看 | 给代码用 |
|---|---|---|---|
| 入口和用法 | [AGENTS.md](AGENTS.md) | 本页 | — |
| 业务信息 | [business/报销系统.md](business/报销系统.md)（按 [模板](business/模板.md) 写） | 同一份 | — |
| 基础样式 | [tokens/ui-tokens.json](tokens/ui-tokens.json) | 展示站“基础样式” | `build/ui-variables.css`（自动生成） |
| 主题（标准、明快、严肃） | [ued/主题.md](ued/主题.md)、`tokens/themes/` | 展示站“主题”三栏对比；顶部工具栏可切换 | 外层加 `data-theme`，页面代码不变 |
| 组件 | [src/components/README.md](src/components/README.md) | 展示站“组件” | `src/components/` |
| UED 规则 | [ued/README.md](ued/README.md) | 展示站“UED 规则 → 规则正反例”（每条有正反例） | `scripts/check-ui.mjs` |
| 经验蒸馏 | [ued/经验蒸馏.md](ued/经验蒸馏.md) | 展示站“UED 规则 → 经验蒸馏” | — |
| 复核要求、存量改造 | [ued/复核要求和经验.md](ued/复核要求和经验.md)、[ued/存量页面改造.md](ued/存量页面改造.md) | 展示站“UED 规则”下同名两页（同一份文件渲染） | — |
| 版本 | [CHANGELOG.md](CHANGELOG.md) | 同一份 | git 标签 |

展示站、组件代码、AI 读的文件都出自这一个目录，改一处，三边一起变。

## 在线看

- 规范展示站：https://dayou-inc.github.io/brand-kit/
- 示范页面：https://dayou-inc.github.io/brand-kit/app/ （右上角可以切换主题；地址加 `?theme=bright` 或 `?theme=serious` 直接打开明快、严肃主题）

合并到 main 后由 `.github/workflows/pages.yml` 自动部署。

## 怎么跑

需要 Node.js 22 或更高版本、本机装有 Chrome（截图用）。

```bash
cd example-app
npm install
npm run dev              # 示范页面：http://localhost:5173
npm run storybook        # 规范展示站：http://localhost:6006
npm run check            # 自动检查，0 个问题才算通过
npm run check -- src/pages/legacy   # 看旧页面和换皮后各有哪些问题
npm run shots            # 截出全部页面和交互状态到 demo/shots/（先开着 npm run dev）
npm run tokens           # 改了 tokens/ui-tokens.json 之后重新生成
```

## 目录

```
example-app/
├── AGENTS.md            AI 入口：先读什么、三种场景怎么做、交付前自检
├── business/            业务说明和模板
├── tokens/              UI 令牌（数值只在这里定义，引用 ../example 的品牌令牌）；themes/ 是明快、严肃主题
├── build/               由令牌生成的 CSS 和各主题对比度表，不要手改
├── ued/                 UED 规则
├── src/components/      组件代码和组件清单
├── src/pages/           示范页面：场景 A、B 的参考结果，legacy/ 是存量页面改造前后
├── src/stories/         规范展示站的内容
├── scripts/             生成令牌、自动检查、截图
└── demo/                演示脚本、提示词、线框图
```

## 流程里每一步在示例里是什么

| 节点 | 在示例里 |
|---|---|
| 01 收集 | 品牌素材在 [example/acme](../example/acme/source-index.md)；业务资料整理成 [business/](business/报销系统.md) |
| 02–04 盘点、比对、提炼 | 得到 UI 令牌、组件清单、UED 规则；方法见仓库根目录的 [docs/方法论.md](../docs/方法论.md) |
| 05 评审 | `npm run check` 查 8 条“自动检查”规则；第二个 AI 按 [demo/提示词.md](demo/提示词.md) 审其余 4 条；人看截图和展示站裁决 |
| 06 发布 | 令牌生成 CSS，组件生成展示站，[CHANGELOG.md](CHANGELOG.md) 记版本 |
| 07 应用 | [AGENTS.md](AGENTS.md) 的场景 A、B、C；参考结果在 `src/pages/` |
| 08 反馈 | 发现没覆盖的情况，按 [ued/README.md](ued/README.md) 最后一节补规则、补检查、补正反例 |

现场演示怎么讲，见 [demo/演示脚本.md](demo/演示脚本.md)。
