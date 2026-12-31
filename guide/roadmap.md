# 上线路计划

> **项目**：SimpleWidget 跨框架组件库
> **文档版本**：v2（详细版）
> **建立于**：2026-12-31
> **状态**：执行中

本文档是 SimpleWidget 上线路工作的**唯一权威计划**。后续所有工作按本文档执行；文档与实际不符时，先改文档再改代码。

---

## 目标

把 SimpleWidget 从「能演示的组件集合」变成「**可发布、可维护、行为一致的跨框架组件库**」。

本轮范围：**Web 三端（Vue 3 / Vue 2 / React）**。Flutter 补齐与上游缺口组件排在后续轮次（见文末）。

---

## 一、工作协议

### 1.1 审核门流程

```
阶段 N 开始
   ↓
执行该阶段全部任务（不推送 main）
   ↓
产出「阶段报告」→ 用户审核
   ├─ 有意见 → 修改 → 再次提交报告（循环）
   └─ 通过   → 开 PR 并推送分支
   ↓
用户合并 PR，并确认进入阶段 N+1
```

**硬性约束**

- 未经用户确认，不进入下一阶段
- 所有提交走 **PR 模式**：分支 → 推送分支 → 开 PR → 由用户审核合并
- **任何情况下不直接 push `main`**

### 1.2 提交约定

| 项 | 规则 |
|---|---|
| 分支命名 | `feat/phase-<N>-<framework>`，例如 `feat/phase-1-react` |
| commit message | conventional commits：`fix(vue3):` / `feat(react):` / `docs:` / `chore:` / `ci:` |
| 署名 | 每个 commit message 结尾附 `Co-Authored-By: Claude Code <noreply@anthropic.com>` |
| 粒度 | 一个 commit 解决一类问题，便于单条审阅与回滚 |
| 仓库 | 每个仓库独立提交，互不牵连 |

### 1.3 阶段报告结构

每个阶段结束时给出：

1. **本阶段目标** —— 一句话
2. **实际改动** —— 按子任务列出，标注文件路径
3. **验证结果** —— 贴**真实命令输出**（不是「应该通过」）
4. **与计划的偏差** —— 有出入的地方明确说明
5. **遗留问题** —— 没做的和原因
6. **需要用户决定的事** —— 决策点，不代为拍板
7. **PR 列表** —— 仓库、分支、PR 链接、commit 明细

### 1.4 全局验收标准

**每个 Web 包**（`simplewidget-for-vue3` / `-vue2` / `-react`）：

| # | 标准 | 验证命令 |
|---|------|---------|
| A1 | 类型检查 0 错误 | `pnpm exec tsc --noEmit` / `pnpm exec vue-tsc --noEmit` |
| A2 | 构建产出**库**（ESM + CJS/UMD + CSS + 字体） | `pnpm build` |
| A3 | 测试全绿 | `pnpm test:run` |
| A4 | lint 干净 | `pnpm lint` |
| A5 | CI 配置存在且必跑上述四项 | `.github/workflows/ci.yml` |
| A6 | `npm publish --dry-run` 通过 | 打包后执行 |
| A7 | 58 个组件全部从入口导出 | 入口导入测试 |
| A8 | 每个组件族至少一个测试 | 测试文件清单 |

**跨包**：

| # | 标准 | 验证方式 |
|---|------|---------|
| B1 | 14 条共享行为三端一致 | 逐项 diff 验收表 |
| B2 | 单一 design token 源，无手写副本 | `npm run tokens:validate` |
| B3 | 无用户输入进入 HTML 解析 sink | 人工审计 + 测试 |
| B4 | 图标字体在生产构建可用 | 三个 `dist/` 均含字体且路径可解析 |
| B5 | 主题样式表每组件唯一来源 | 无漂移副本 |

---

## 二、仓库结构

| 仓库 | 位置 | 默认分支 | 本轮角色 |
|---|---|---|---|
| `SimpleWidget_for_vue3` | `SimpleWidget_for_vue3/` | `main` | **参考实现** |
| `SimpleWidget_for_vue2` | `SimpleWidget_for_vue2/` | `main` | 移植对齐 |
| `SimpleWidget_for_React` | `SimpleWidget_for_React/` | `main` | 移植对齐 |
| `SimpleWidget_for_Flutter` | `SimpleWidget_for_Flutter/` | `main` | 本轮只做 token 接入 |
| `design-tokens` | `design-tokens/` | `main` | token 单一真源 |
| `docs` | `docs/` | `master` | 本文档 + 组件文档站 |

> Vue 3 是事实上的参考实现：Vue2 / React 的组件都是从 Vue3 移植的，且 Vue3 收到了 Vue2/React 没有的后续修复。行为规范以 Vue3 为准。

---

## 三、跨框架行为规范（14 条）

三端必须完全一致。Vue 3 为参考实现，Vue 2 / React 对齐。

| # | 行为 | 规范 |
|---|------|------|
| 1 | 尺寸命名 | `large` / `middle` / `small` / `mini`（**不是** `medium`） |
| 2 | 颜色 | 全部走 design token，组件内不出现硬编码 hex |
| 3 | 双向绑定 | Vue：`modelValue` + `update:modelValue`；React：`value` + `onChange` |
| 4 | Slider 拖拽 | pointerdown 拖动实时更新并 emit；`step`/`min`/`max`/`disabled` 生效 |
| 5 | Upload limit | 超限拒绝并提示；`URL.createObjectURL` 在移除/卸载时 revoke |
| 6 | Tree 复选框 | 真实 checkbox；`checkedKeys` / `onCheck` 生效 |
| 7 | Tree 展开 | `defaultExpandAll` 生效；`tree` 与 `tree-node` 同一套展开键方案 |
| 8 | Pagination 跳转 | 非法输入不得产生 `NaN`；`pageSelect` 实现 |
| 9 | Select filterable | 真实过滤输入框并按输入过滤选项 |
| 10 | Button loading | `loading` 属性 + 转圈 + 禁用，三端齐备 |
| 11 | Message/Notification | 用户文本走 `textContent`，绝不拼进 HTML |
| 12 | Steps 序号 | 按注册顺序 1/2/3 |
| 13 | 图标字体 | 构建产物含字体，CSS 路径可解析 |
| 14 | 主题样式表 | 每组件唯一样式来源，不留漂移副本 |

---

## 四、阶段划分与依赖

```
阶段 0 规范与基线固化 ──┬──> 阶段 1 三端核心修复 ──> 阶段 2 一致性验收
        （独立）        │        （3 路并行）            （独立）
                       │
                       └──> 阶段 3 文档站 ──> 阶段 4 根目录治理 ──> 阶段 5 发布
                                    （独立）        （独立）           （独立）

阶段 6 Flutter 补齐（下一轮）   阶段 7 上游缺口组件（再下一轮）
```

---

## 五、阶段 0 — 规范与基线固化

**目标**：先把「什么是对的」写死，后面所有改动才有唯一裁判。

| # | 任务 | 状态 |
|---|------|------|
| 0.1 | `design-tokens/tokens.json` 设为唯一真源 | ✅ |
| 0.2 | `scripts/build-tokens.mjs` 生成 ts/scss/css/dart | ✅ |
| 0.3 | `scripts/validate-tokens.mjs` 校验器（生成文件是否最新 + 三端主题是否与 token 一致） | ⬜ |
| 0.4 | `scripts/open-pr.mjs` PR 工具（无 `gh` CLI，走 GitHub API + keychain 凭据） | ✅ |
| 0.5 | 跨框架行为规范（本文档第三节） | ✅ |
| 0.6 | 文档站侧边栏覆盖全部 58 个组件（原 35 个游离） | ✅ |
| 0.7 | 补 7 个缺失组件文档页 | ✅ |
| 0.8 | 重写首页、指南首页；新增 install / quickstart | ✅ |
| 0.9 | 接入 `design-tokens` 与 `docs` 远端仓库（此前未接） | ✅ |

### 5.1 已修正的 token 错误

| 位置 | 错误值 | 修正值 | 原因 |
|---|---|---|---|
| `fontSizes` | `large:16 / middle:14 / small:12 / mini:12` | `15 / 14 / 13 / 12` | small 与 mini 同值，笔误；实际组件用的是 15/14/13/12 |
| `colors.text.light.info` | `#fcc202` | `#909399` | 该槽位填的是 warning 色；同族其余均为各自本色 |

### 5.2 已发现的 token 与主题不一致（阶段 2 修）

各框架的 `var-color.scss` 用 `lighten()/darken()` **重新推导**颜色，与 token 声明值全部不符：

| 类型 | token 声明 | SCSS 推导 | 后果 |
|---|---|---|---|
| `light.info` | `#e8e8ef` | `#ffffff` | `lighten(#909399, 42%)` 溢出成纯白 |
| `light.primary` | `#e8edfd` | `#dee5fd` | 偏色 |
| `light.default` | `#f9f9f9` | `#f8f8f8` | 微差 |
| `hover.default` | `#e0e0e0` | `#e8e8e8` | 偏亮 |
| `hover.danger` | `#ff3333` | `#ff5857` | 明显偏亮 |

**结论**：`design-tokens/` 此前是装饰性的，真实样式由另一套推导决定。阶段 2 统一改为直接消费 token 值。

### 5.3 审核要点

- token 值变更会改变视觉（浅色系 6 个值 + 字号阶梯），需确认接受
- 字号阶梯 `15/14/13/12` 与 `tag` 现有的 `14/13/12/11`（刻意小一号）并存，是否保留 tag 偏移

---

## 六、阶段 1 — 三端核心修复

**目标**：三端各自的「坏」清零，并且从 demo app 变成可发布的库。三路并行，各自独占一个仓库。

### 6.1 Vue 3（参考实现）

#### A. 死属性 / 失效属性

| 文件 | 问题 | 修法 |
|---|---|---|
| `packages/base/button/button.vue:32` | `ButtonSize` 含 `'medium'`，但所有 SCSS 尺寸表与 token 都是 `'middle'` | 类型改为 `'middle'`；顺查 select / input / input-number / tag / space |
| `packages/base/dialog/dialog.vue` | `width` 声明但模板无绑定 | `sw-dialog__container` 加 `:style` |
| `packages/base/menu/menu.vue:18` | `activeIndex = computed(() => props.defaultActive)`，高亮永不动 | 改为真实 state，`defaultActive` 变化时重同步 |
| `packages/base/badge/badge.vue:23-24` | `background` / `color` 声明未用 | 应用到徽标内容 |
| `packages/base/ripple/ripple.vue:11-12` | `startOpacity` / `endOpacity` 声明未用 | 应用到水波纹 |
| `packages/base/avatar/avatar.vue:19` | `isLoaded` 死状态 | 使用或删除 |
| `packages/base/select/select.vue:22-29` | `focus` / `blur` 声明但不触发 | 触发 |
| `packages/base/tree/tree.vue:27` | `checkedKeys` 声明未用 | 接入复选框 |
| `packages/base/steps/steps.vue` | `current` 注入 context 但无人消费 | 接入步骤状态计算 |

#### B. 共享行为补齐

| 行为 | 文件 | 要点 |
|---|---|---|
| Slider 拖拽 | `packages/base/slider/slider.vue` | 当前只有 track/fill/thumb，**零事件处理**；加 pointerdown 拖动 + `step`/`min`/`max`/`disabled` |
| Upload limit | `packages/base/upload/upload.vue` | `limit` 从未生效；超限拒绝 + 提示 |
| Upload 内存 | 同上 | `URL.createObjectURL` 从不 revoke |
| Tree 复选框 | `packages/base/tree/tree.vue` | `showCheckbox` 渲染字面量 `☐` |
| Tree 展开 | `tree.vue` + `tree-node.vue` | `defaultExpandAll` 未用；两处展开键方案不同（`String(index)` vs `props.label`） |
| Pagination NaN | `packages/base/pagination/pagination.vue:58-61` | `parseInt('')`→NaN，守卫对 NaN 不生效 |
| Pagination pageSelect | 同上 | 声明未实现 |
| Select filterable | `packages/base/select/select.vue` | 无过滤输入框 |

#### C. 主题与样式

- 补 4 个缺失主题文件：`back-top.scss` / `count-down.scss` / `infinite-scrolling.scss` / `watermark.scss`
- `back-top.vue` / `watermark.vue` / `infinite-scrolling.vue` 内联硬编码色（`#2d5af1`）→ 改走 token
- `count-down.vue` 无 `<style>` 块 → 补
- `checkbox-group.vue` / `radio-group.vue` 无 `<style>` 块 → 补
- `icon.vue` 的 `<style lang="scss"></style>` 是空的 → 显式引入 `theme/icon.scss`
- 图标字体路径 → 修（当前 0 字体文件进 `dist/`）
- `@font-face` 重复 20 次 → 去重

#### D. 打包与工程化

- 根 `pnpm build` 失效（根目录无 `index.html`）→ 修
- 新建 `packages/index.ts`：导出全部 58 组件 + 带 `install(app)` 的默认插件
- vite `build.lib`（ESM + UMD，`vue` 为 external），demo 构建与库构建分离
- `package.json`：`private:false`、版本 `0.1.0`、license / author / repository / keywords / files / exports / peerDeps / publishConfig
- `README.md` / `LICENSE` / `CHANGELOG.md`
- Vitest + @vue/test-utils v2 + jsdom；每组件族至少一个测试；入口导出完整性测试
- `.github/workflows/ci.yml` + `publish.yml`
- 清理 `fighting-design` 空文件；`workspaces` 字段与 pnpm 不兼容 → 改 `pnpm-workspace.yaml`

### 6.2 Vue 2

#### A. Vue 2 专属致命问题

| 文件 | 问题 | 修法 |
|---|---|---|
| `dialog.vue:80`、`confirm-box.vue:70`、`image-preview.vue:35` | 使用 `<teleport>` —— **Vue 3 才有**，Vue 2.6 下报未知元素、`appendToBody` 静默失效 | 改为真正的挂载到 body 的实现 |
| `tabs/tabs.vue:38-43` | `provide()` 快照：`activeName: { value: this.activeName }` → **Tab 高亮永不移动** | 改 getter（`steps.vue:18` 已是正确范式） |
| `menu/menu.vue:27-33` | 同上，`activeIndex` 冻结 → 菜单高亮不跟随点击 | 改 getter |
| `select/select.vue:61-69` | 同上，`filterText` 冻结 → **`filterable` 功能完全失效** | 改 getter |
| `tree/tree.vue` | **完全没有 `provide()`** → `tree-node` 的 `inject` 拿到 undefined，整棵树不可用 | 补 provide；修 `tree-node` 对非 ref 读 `.value` 的错误 |
| `form/form.vue` | `data()` 建空对象、`created()` 才赋 model，而 `provide()` 早于 `created` → 子组件永远拿到空 model | model 移进 `data()`；`labelWidth`/`labelPosition` 用 getter |
| `calendar/calendar.vue` | `value` 属性从未被读 | 从 `value` 初始化 `currentDate` |
| `steps-item.vue:45,48` | 硬编码 `"1"` → 每步都显示 1 | 移植 Vue3 的 `registerItem`/`getItemIndex` |
| `dropdown/` | 唯一没有 `index.ts` 的组件，装不上导不出 | 补 |
| `checkbox-group/` `radio-group/` | 子组件读的是 group 的**属性**而非内部 `localValue` → 勾选后不显示选中 | group 暴露实时内部状态 |
| `confirm-box.vue:47-55` | `handleConfirm` 是 `async` 但没 await 任何东西 → loading 同 tick 置起清除，转圈不显示 | 真正 await |
| `upload.vue:29` | 死数据属性 `inputRef`（模板用的是 `$refs`） | 删除 |

#### B. API 对齐 Vue 3

- `button.vue` 补 `loading`（`confirm-box` 已在传 `:loading`，当前无效）
- `tag.vue`：`click`/`close` 事件 → `onClick`/`onClose` 属性
- `confirm-box.vue` 补 `onConfirm`/`onCancel`/`onClose` 属性
- `ripple.vue` 补 `startOpacity`/`endOpacity`
- `input.vue` 补 `onInput`/`onChange`/`onFocus`/`onBlur`/`onEnter`/`onSearch`/`onClear` 属性

#### C. 共享行为 + XSS

- 与 Vue 3 相同的 8 项共享行为
- `message/index.ts:63` 与 `notification/index.ts:60` 的 `div.innerHTML = \`...${options.message}...\`` → 移植 Vue3 的 `c2180c0` 修复（Vue2 无 `createVNode`，用 `createElement` + `textContent`）

#### D. 打包与工程化

- `packages/index.ts` 聚合导出 + Vue 插件
- vite `build.lib`（ESM + UMD，`vue` external），保留 demo 构建
- npm 元数据 / README / LICENSE / CHANGELOG
- Vitest + @vue/test-utils v1 + jsdom；每组件族测试 + 入口导出测试
- CI + publish workflow
- 消除 51 条 sass 废弃警告（`lighten()`/`darken()` → `color.adjust()`/`color.scale()`）
- `pnpm-lock.yaml` 被 gitignore —— 库项目应提交锁文件
- 扩充 `dev/src/App.vue`（当前只注册 16/58）

### 6.3 React

#### A. 构建阻断（80 个 TS 错误）

| 类别 | 数量 | 修法 |
|---|---|---|
| TS2304 `Cannot find name 'SX'` | 41 | barrel 用了 `export { default as X } from './x'; export default X;` —— 重导出不产生本地绑定。改为 `import X from './x'; export { X }; export default X;` |
| TS2307 模块找不到 | 2 | `confirm-box.tsx` 导 `'../button'`、`date-picker.tsx` 导 `'../input'` —— 这两个目录没有 `index.ts` |
| TS2614 未导出成员 | 2 | `form.tsx` 未导出 `FormContext`、`menu.tsx` 未导出 `MenuContext` → `form-item` / `menu-item` **运行时直接崩** |
| TS2528 重复默认导出 | 2 | `checkbox-group/index.ts` |
| TS2503 找不到命名空间 | 1 | `count-down.tsx` 用 `NodeJS.Timeout`，但 app tsconfig 的 `types` 只有 `vite/client` |
| TS1484 类型导入 | 1 | `select.tsx` 的 `ReactNode` |
| TS7053 / TS2339 / TS2322 / TS2345 / TS6133 | 31 | 逐个修 |

#### B. 缺失的 barrel

17 个组件没有 `index.ts`：`alert, avatar, badge, breadcrumb, button, card, checkbox, dialog, empty, input, pagination, progress, radio, select, switch, table, tabs`

#### C. 6 组重复实现（同名组件两套 API）

| 组件 | 重复位置 | 处理 |
|---|---|---|
| `SFormItem` | `form/form.tsx:52`（可用） / `form-item/form-item.tsx:10`（崩） | 留 `form-item/`，`form.tsx` 改为引用 |
| `SMenuItem` | `menu/menu.tsx:51` / `menu-item/menu-item.tsx:10` | 同上 |
| `SCheckboxGroup` | `checkbox.tsx:30`（`value`） / `checkbox-group.tsx:22`（`modelValue`） | 统一属性名 |
| `SRadioGroup` | `radio.tsx:30` / `radio-group.tsx:22` | 同上 |
| `STabsItem` | `tabs/tabs.tsx:60`（可用） / `tabs-item/tabs-item.tsx:10`（桩） | 留一份并实现 |
| `SBreadcrumbItem` | `breadcrumb/breadcrumb.tsx:26` / `breadcrumb-item/breadcrumb-item.tsx:8` | 同上 |

#### D. 桩组件

`tree-node`（无 context、无展开、无 disabled）、`tabs-item`（`label`/`name` 未用）、`dropdown-item`（点了不关菜单）、`form-item`、`menu-item`

#### E. 行为修复

| 文件 | 问题 | 修法 |
|---|---|---|
| `badge.tsx:43` | 算出的 `classNames` 被丢弃，根元素写死 `className="sw-badge"` → **类型样式全丢** | 应用 `classNames` |
| `tabs.tsx` | 给每个子元素 `cloneElement(..., {isTab:true})`，而 `isTab` 分支只渲染导航项 → **面板内容永不显示** | 渲染 `.sw-tabs__body` |
| `message.tsx` / `notification.tsx` | `div.innerHTML` 拼接用户内容 → **XSS** | 用 `textContent` |
| 同上 | `useEffect(..., [duration, onClose])` —— 内联箭头函数每次渲染换身份 → **定时器反复重置，toast 可能永不消失** | 依赖稳定化 |
| 同上 | 缺 hover 暂停（Vue3/Vue2 都有） | 补 |
| `select.tsx:100` | 展开时不触发 `onVisibleChange` | 补 |
| `select.tsx` / `input.tsx` | `onClear` 不回传清空值 | 补 |
| `button.tsx` | 缺 `loading` → `confirm-box` 传的 `loading` 被静默忽略 | 补 |
| `back-top.tsx` | 缺 `target` | 补 |
| `ripple.tsx` | 缺 `startOpacity`/`endOpacity` | 补 |
| `textarea.tsx` | `maxlength` → `maxLength` 大小写分歧 | 统一 |
| `dialog.tsx` | `appendToBody` 声明未解构 → 无传送；缺 `headerBefore`/`headerAfter`/`footer` slot | 补 |
| `dropdown.tsx` | 位置式 children（`children[0]`/`children[1]`），条件渲染就崩；3 个 TS7053 | 稳健化 |
| `breadcrumb.tsx:10` | `separator` 收了不用，硬编码 `/` | 接通 |
| `table.tsx` | 缺 `tfoot`/`empty` slot | 补 |
| `calendar.tsx` / `date-picker.tsx` | `useState(value)` 只取初值，父组件改了不跟随 | 加同步 effect |
| `tabs.tsx` | `value` 只作初值 | 加同步 effect |
| `checkbox.tsx:36`（内联版） | `useState` 不跟随 `value` | 加同步 effect |
| `count-down.tsx` | 未暴露 `start`/`stop`/`reset`（Vue3 有 `defineExpose`） | `forwardRef` + `useImperativeHandle` |
| `menu.tsx:56` | `mode` 未被消费；`activeIndex` 需为真实状态 | 修 |

#### F. 样式表

- 28 份组件本地 scss 中 **20 份已与 `src/theme/` 漂移**（box / confirm-box / date-picker / divider / dropdown / form / image / input-number / layout / link / loading / message / notification / ripple / slider / space / steps / textarea / tooltip / upload）。`date-picker.scss` 漂移最严重：padding、`border-color`、box-shadow 都不同，且整个 `&__nav-btn` 块缺失
- `src/theme/base.scss`、`form.scss`、`icon.scss`、`steps.scss` **从未被任何组件引用** → `form` / `steps` 完全没有样式（构建产物中 `sw-form`、`sw-steps` 出现 0 次）
- 图标字体路径 → 修（当前 0 字体文件进 `dist/`）
- `@font-face` 重复 10 次 → 去重

#### G. 打包与工程化

- `src/index.ts` 聚合导出；vite `build.lib`（ESM + CJS，`react`/`react-dom`/`react/jsx-runtime` external）
- npm 元数据 / README / LICENSE / CHANGELOG
- Vitest + @testing-library/react + jsdom；每组件族测试 + 入口导出测试
- CI + publish workflow
- 删除空的 `packages/base/`

### 6.4 阶段 1 审核要点

- 三端各约 10–15 个 commit，建议**逐仓库审阅**，而不是一次看 40 个
- 特别需要过目的：
  1. React 统一后的双值绑定约定（`modelValue` 还是 `value`）—— 影响 React 用户写法
  2. Vue2 `<teleport>` 的替代实现方式（DOM 搬移 vs 别的）
  3. 三端 `loading` 的属性名与动画实现
  4. React 删重复实现后保留了哪一份

---

## 七、阶段 2 — 一致性验收与 token 接入

**目标**：把三端拉回同一条线，并把主题样式改到直接吃 token。

| # | 任务 | 产出 |
|---|------|------|
| 2.1 | 按第三节 14 条逐项 diff 三端实现 | 验收表（每条 × 三端 × 通过与否） |
| 2.2 | 三端 `var-color.scss` 改为直接消费生成的 token 值，删除 `lighten()/darken()` 推导 | 消除 5.2 节列出的不一致 |
| 2.3 | 三端 `var-size.scss` 对齐 token 的 `sizes` / `fontSizes` / `borderRadius` | 统一阶梯 |
| 2.4 | 图标字体：三个 `dist/` 均含字体且 CSS 路径可解析 | 验证脚本 |
| 2.5 | 组件清单核对：58 × 3 全部导出、全部有测试 | 核对表 |
| 2.6 | `scripts/validate-tokens.mjs` | CI 可用 |
| 2.7 | 三端 API 表交叉核对（props 名 / 类型 / 默认值） | API 差异表 |

**审核要点**：14 条行为规范是否真的三端一致；token 接入后的视觉变化是否可接受。

---

## 八、阶段 3 — 文档站建设

**目标**：文档与实现一致，且不靠手写维护。

| # | 任务 | 状态 |
|---|------|------|
| 3.1 | 侧边栏覆盖全部 58 个组件 | ✅ |
| 3.2 | 补 7 个缺失组件页 | ✅ |
| 3.3 | 重写首页、指南首页 | ✅ |
| 3.4 | `install.md` / `quickstart.md` | ✅ |
| 3.5 | **API 表生成器**：从三端源码提取 props/events 生成文档 | ⬜ |
| 3.6 | **组件状态矩阵页**（58 × 4 框架） | ⬜ |
| 3.7 | **迁移指南**（Vue2 ↔ Vue3 ↔ React API 对照表） | ⬜ |
| 3.8 | **主题定制页**（token 覆盖、变量表） | ⬜ |
| 3.9 | 贡献指南页 | ⬜ |
| 3.10 | 30 个缺 Events 表的组件页补齐 | ⬜ |
| 3.11 | `layout.md` 缺 Vue3 标签页 —— 修正 | ⬜ |
| 3.12 | 部署配置（GitHub Pages / Vercel） | ⬜ |

**审核要点**：文档内容准确性；生成器产出的表是否可读。

---

## 九、阶段 4 — 根目录与仓库治理

| # | 任务 | 说明 |
|---|------|------|
| 4.1 | 根 `README.md` | 项目总览、六仓库关系、目录说明、上手 |
| 4.2 | `TODO.md` 重写为真实状态 | 现版本把 Vue2/React 标为 100% 完成，与事实严重不符；且只列 `List` 一个缺失组件，实际缺约 25 个 |
| 4.3 | 删除空目录 `components/{react,vue2,vue3}` | 遗留脚手架 |
| 4.4 | 根 `package.json` | 统一脚本入口（tokens / docs / pr） |
| 4.5 | 根 `CHANGELOG.md` | 跨包版本记录 |
| 4.6 | `design-tokens` 与 `docs` 的 CI | token 校验 + 文档构建 |

---

## 十、阶段 5 — 发布与发版

| # | 任务 | 说明 |
|---|------|------|
| 5.1 | 三包 `npm publish --dry-run` 通过 | 内容、体积、文件清单核对 |
| 5.2 | 版本号 `0.1.0`，CHANGELOG 齐全 | |
| 5.3 | 发布流程写进 CONTRIBUTING | |
| 5.4 | tag → CI 自动发版 | workflow 就绪，触发需用户执行 |
| 5.5 | 实际 `npm publish` | **需 npm token**，本轮做到 dry-run 通过 |

---

## 十一、阶段 6 — Flutter 补齐（下一轮）

当前 Flutter 只有 Button + tokens，1/58。

批次顺序：基础件（Icon / Badge / Tag / Loading / Ripple / Tooltip）→ 表单（Input / Textarea / InputNumber / Checkbox / Radio / Switch / Select / Slider）→ 布局（Layout / Box / Divider / Space / Link）→ 反馈（Alert / Dialog / Message / Notification / ConfirmBox）→ 数据展示（Table / Card / Image / Avatar / Progress / Skeleton / Empty / Pagination）→ 导航（Tabs / Menu / Breadcrumb / Dropdown / Steps）→ 高级（Form / DatePicker / Upload / Tree / Calendar）→ 业务（CountDown / BackTop / Watermark / InfiniteScrolling / ImagePreview）

- 每批对齐第三节 14 条规范
- 需先修：`_getTextColor()` / `_getFontSize()` 计算了但从未应用（文字颜色与字号不生效）
- `tokens.dart` 已接入生成管线，Flutter 直接消费

## 十二、阶段 7 — 上游缺口组件（再下一轮）

上游 `fighting-design` 有而本项目缺的约 25 个：
`aside` `avatar-group` `button-group` `close-btn` `collapse-animation` `drawer` `expand-card` `footer` `header` `list` `list-item` `number-animate` `page-header` `rate` `sticky-card` `submenu` `svg-icon` `swap` `text` `time-picker` `toolbar` `toolbar-item` `trigger` `up-load`

---

## 十三、风险登记

| 风险 | 影响 | 应对 |
|---|---|---|
| 三端并行改设计决策，可能发散 | 行为不一致 | 阶段 2 强制 diff 验收，以 Vue 3 为准 |
| 需 npm token 才能真发版 | 无法真正发布 | 本轮到 dry-run 通过，实际发布留给用户 |
| 同时改动 58×3 个组件，回归面大 | 可能引入新问题 | 每组件族有测试兜底；分批提交便于回滚 |
| Flutter 本轮不动 | 四端不同步 | 文档与 README 如实标注 Flutter 为 preview |
| 组件数量持续膨胀 | 维护成本上升 | 阶段 2 定死 API 契约，新增组件需三端同步 |

---

## 十四、进度快照

| 阶段 | 状态 |
|------|------|
| 0 规范与基线固化 | 🟢 已完成 —— token 单一真源 + 生成/校验管线、PR 工具、文档站骨架（58 组件全可达 + 7 个指南）、CI |
| 1 三端核心修复 | 🟢 已完成 —— 三端各自开 PR，全部经独立验证（类型检查 / 测试 / lint / 构建 / publish dry-run / 消费者冒烟） |
| 2 一致性验收与 token 接入 | 🔄 进行中 —— 三端 PR 已开；一致性检查 **13 个组件全部通过**；另发现并修复 React 受控 prop 失效、select 不可聚焦 |
| 3 文档站建设 | 🟢 已完成 —— API 表生成器、冒烟测试脚本、一致性检查脚本、**示例校验脚本**、58 组件页 + 8 个指南页、CI + Pages 部署 |
| 4 根目录与仓库治理 | 🟢 已完成 —— 六个仓库的描述/主页/topics 已补齐；Flutter 包补入口文件、LICENSE、pubspec 元数据；workflow 三包统一 |
| 5 发布与发版 | 🟡 三包 `publish --dry-run` 与消费者冒烟均通过，publish workflow 已统一；**实际发布待 npm token** |
| 6 Flutter 补齐 | 🔄 进行中 —— Button 已完成并有测试；包已可 import；其余 57 个组件下一轮 |
| 7 上游缺口组件 | ⏸ 再下一轮 |

### 已开出的 PR

| 仓库 | PR | 内容 |
|---|---|---|
| `design-tokens` | [#1](https://github.com/SimpleWidget/design-tokens/pull/1) | 生成管线 + 两处 token 值修正 |
| `docs` | [#1](https://github.com/SimpleWidget/docs/pull/1) | 侧边栏全覆盖、指南补齐、CI、API 表生成器、冒烟测试、roadmap |
| `SimpleWidget_for_vue3` | [#1](https://github.com/SimpleWidget/SimpleWidget_for_vue3/pull/1) | 死属性修复、共享行为补齐、打包成库、测试、CI |
| `SimpleWidget_for_vue2` | [#1](https://github.com/SimpleWidget/SimpleWidget_for_vue2/pull/1) | Vue 2 特有缺陷修复（teleport / provide 快照 / v-model）、打包成库、测试、CI |
| `SimpleWidget_for_React` | [#1](https://github.com/SimpleWidget/SimpleWidget_for_React/pull/1) | 构建修复、行为对齐、打包成库、测试、CI |
| `SimpleWidget_for_Flutter` | [#1](https://github.com/SimpleWidget/SimpleWidget_for_Flutter/pull/1) | Button 文字样式修复 + token 接入 |

### 阶段 2 的 PR

| 仓库 | PR | 内容 |
|---|---|---|
| `SimpleWidget_for_vue3` | [#2](https://github.com/SimpleWidget/SimpleWidget_for_vue3/pull/2) | button 显式 emit click + workflow 统一 |
| `SimpleWidget_for_vue2` | [#2](https://github.com/SimpleWidget/SimpleWidget_for_vue2/pull/2) | 事件名与载荷对齐规范 |
| `SimpleWidget_for_React` | [#2](https://github.com/SimpleWidget/SimpleWidget_for_React/pull/2) | 事件名与载荷对齐规范 |
| `SimpleWidget_for_Flutter` | [#2](https://github.com/SimpleWidget/SimpleWidget_for_Flutter/pull/2) | 公开入口文件、pubspec 元数据、LICENSE、真实测试、CI |
| `docs` | [#1](https://github.com/SimpleWidget/docs/pull/1) | API 一致性规范 + 一致性检查脚本 |

### 补开的 PR（合并时机遗漏）

首批 PR 合并时，分支的 tip 比合并那一刻的提交旧 —— 后续推的提交没有进入默认分支。逐仓库核对后补开：

| 仓库 | PR | 补回的内容 |
|---|---|---|
| `design-tokens` | [#2](https://github.com/SimpleWidget/design-tokens/pull/2) | CI 门禁（该仓库此前**完全没有 CI**）+ 校验器输出改进 |
| `docs` | [#2](https://github.com/SimpleWidget/docs/pull/2) | API 生成器、一致性检查、冒烟测试、API 规范、迁移指南、README、站点部署 —— 共 13 个提交 |
| `SimpleWidget_for_vue3` | [#3](https://github.com/SimpleWidget/SimpleWidget_for_vue3/pull/3) | workflow 注释英文化 |

`docs` 仓库的默认分支是 `master`，其余五个是 `main` —— 写脚本时按 `main` 假定会静默失败，加上合并时机，最终漏网。已记入项目记忆。

### 阶段 1 的验证结果

每个包都独立跑过完整检查，未采信 agent 的自述。

| | Vue 3 | Vue 2 | React |
|---|---|---|---|
| 类型检查 | 0 错误 | 0 错误 | 0 错误（此前 80 错误） |
| 测试 | 191 / 13 文件 | 106 / 13 文件 | 191 / 27 文件 |
| lint | 干净 | 干净 | 干净 |
| 构建产物 | ESM+UMD+CSS+字体+类型 | ESM+UMD+CJS+CSS+字体+类型 | ESM+CJS+CSS+字体+类型 |
| publish dry-run | 283.1 kB / 187 文件 | 222.8 kB / 301 文件 | 197.5 kB / 136 文件 |
| 消费者冒烟 | 58 组件全导出、字体可解析、类型齐全 | 同左 | 同左 |
| token 校验器 | 0 warning | 0 warning | 0 warning |

### 阶段 2：跨端 API 分歧与统一

比对脚本逐组件扫描三端的事件名，发现 6 处真实分歧（框架惯用法差异除外）：

| 组件 | 分歧 |
|---|---|
| `upload` | 超限事件：Vue2 叫 `limit`，Vue3/React 叫 `exceed`；React 缺 `onRemove`；Vue3 多一个 `limit` 事件 |
| `tree` | Vue2/React 缺 `toggle` 与 `update:checkedKeys` / `update:expandedKeys` |
| `pagination` | 页容量事件：Vue3 叫 `sizeChange`，Vue2/React 叫 `pageSizeChange` |
| `button` | Vue2 显式 emit `click`，Vue3 靠原生 fallthrough（可用但 API 面不一致） |
| `confirm-box` | Vue2 多 emit `confirm`/`cancel`，Vue3/React 只有 props |

另有 `slider` / `tabs` / `select` / `dialog` 在 React 侧用 `value` + `onChange` 表达 Vue 的 `update:*` —— 属框架惯用法，已写入迁移指南，不算分歧。

统一方案写在 [API Consistency](/guide/api-consistency)，并**做成了自动化检查**：

```bash
npm run consistency:check
```

`docs/scripts/check-consistency.mjs` 读三端源码比对每个组件暴露的 API，把平台固有差异作为别名排除，只报真实分歧；同时检查两个已退役的值（React 的 `'medium'` 尺寸、Vue 2 的 `confirm` / `cancel` emit）。该检查已接入 `docs` 仓库的 CI —— 三端 API 一旦分叉，CI 会失败。

除上述 6 处外，脚本还额外发现一处规范里原本没写的缺口：**React 的 `SSelect` 完全没有 `onFocus` / `onBlur`**，而 Vue 3 有。已补入规范并要求实现。

### 阶段 2 的验证结果

| | Vue 3 | Vue 2 | React |
|---|---|---|---|
| 类型检查 | 0 错误 | 0 错误 | 0 错误 |
| 测试 | 191 / 13 文件 | 123 / 13 文件 | 201 / 27 文件 |
| lint | 干净 | 干净 | 干净 |
| 构建产物 | ESM+UMD+CSS+字体+类型 | ESM+UMD+CJS+CSS+字体+类型 | ESM+CJS+CSS+字体+类型 |
| 消费者冒烟 | 58 组件全导出、字体可解析、类型齐全 | 同左 | 同左 |

一致性检查：**13 个组件全部三端一致，0 分歧**。

### 阶段 2 中发现并修复的额外缺陷

对齐 API 的过程中暴露出几处规范里没有的缺陷，都已修掉：

| 缺陷 | 影响 |
|---|---|
| **React `STree` 的受控 prop 失效** —— `expandedKeys` / `checkedKeys` 只在 prop 自身变化时同步，用户点击后内部状态与 prop 就此脱钩 | 受控用法实际上不可控 |
| **React `SSelect` 不可聚焦** —— 包装层没有 `tabindex`（Vue 3 与 Vue 2 都有） | 键盘无法操作，`onFocus` / `onBlur` 永远不会触发 |
| **Vue 2 `SButton` 接受尺寸 `'medium'`** —— 主题只有 `middle`，`'medium'` 生成的类没有对应规则 | 静默按默认尺寸渲染 |
| **React `SButton` 的 `size` 类型含 `'medium'`** | 同上 |

前两项与第三项是这次对齐工作时新写的测试发现的 —— 规范里只写了「`size` 统一为 `middle`」，没有涉及受控 prop 与可聚焦性。

### 文档站：示例与源码的一致性

`docs/scripts/check-examples.mjs` 读取每个组件页的代码示例，把每一个属性、事件与 `v-model` 跟它所在组件的源码比对。它知道每个代码块属于哪个框架（页面用 `::: details Vue3` 标记），也理解各框架的 `v-model` 语义：Vue 3 绑 `modelValue` / `update:modelValue`，Vue 2 绑 `model` 选项声明的 prop 与事件。

首次运行报出 **18 处**：

- `SEmpty` 的 `description` —— 真实的 prop 是 `content`
- `SSwitch` 的 `activeText` / `inactiveText` —— 真实的是 `activeColor` / `inactiveColor`
- `SSkeleton` 的 `animated` —— 真实的是 `active`
- `SWatermark` 的 `content` —— 真实的是 `text`
- `SUpload` 的 `action` / `onSuccess` / `onError` —— **三个都不存在**，组件本身不做网络上传
- `SConfirmBox` 的 `@confirm` / `@cancel` —— 回调是 prop，不是事件
- `SCalendar` / `SDialog` / `SImagePreview` / `SPagination` 的 `v-model` —— 这些组件根本没有 `modelValue`，绑定**完全失效**
- `SCheckboxGroup` / `SRadioGroup` 的 `options` —— 真实的是子组件

读者照抄这些示例会得到静默失效的代码。全部已修，示例检查已接入 CI。

同时修掉了 API 表生成器的一个缺陷：它同步手写 Props 表时从磁盘读原文，把刚生成好的 API 块覆盖掉了 —— 所以生成器一直在报「已是最新」，而 React 侧的 API 块其实停留在旧版本。
