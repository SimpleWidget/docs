# 跨端 API 一致性规范

> 状态：**阶段 2 的执行依据**。三端所有行为差异以本文档为准。
> Vue 3 是参考实现（reference implementation）—— 除非差异是平台固有的，否则以 Vue 3 为准。

## 一、命名原则

| 概念 | Vue 3 / Vue 2 | React |
|---|---|---|
| 值绑定 | `v-model`（`modelValue` + `update:modelValue`） | `value` + `onChange` |
| 状态更新 | `update:xxx` | `onXxxChange`（或语义化名称，如 `onPageSizeChange`） |
| 一次性通知 | `change` / `exceed` / `select` | `onChange` / `onExceed` / `onSelect` |

**平台固有差异不算分歧**，无需统一：`update:modelValue` ↔ `onChange`、`<teleport>` ↔ portal、`v-model` ↔ `value`。

**可数事件名必须一致**：`sizeChange` 不能在 Vue3 叫 `sizeChange`、在 Vue2 叫 `pageSizeChange`。

---

## 二、逐组件规范

### 2.1 Upload（上传）

| 事件 | Vue 3 | Vue 2 | React | 载荷 |
|---|---|---|---|---|
| 变更 | `change` | `change` | `onChange` | `File[]` —— **已接受的文件**（不是 `FileList`） |
| 超限 | `exceed` | `exceed` | `onExceed` | `(files: File[], limit: number)` —— 被拒绝的文件 + 上限值 |
| 移除 | `remove` | `remove` | `onRemove` | `(target: string, index: number)` —— 被移除项的 url + 索引 |

**规则**

- 上限事件名统一为 **`exceed`**。Vue 2 现有的 `limit` 事件**改名为 `exceed`**。
- `change` 的载荷统一为 `File[]`。React 现有的 `FileList` 改为 `File[]`。
- `exceed` 的第二个参数是**上限值**（`limit`），不是当前已选数量。React 现有的 `current` 改为 `limit`。
- React **补上 `onRemove`**。

### 2.2 Tree（树）

| 事件 | Vue 3 | Vue 2 | React | 载荷 |
|---|---|---|---|---|
| 选中 | `select` | `select` | `onSelect` | `(node: TreeNodeData)` |
| 勾选 | `check` | `check` | `onCheck` | `(node: TreeNodeData, checked: boolean)` |
| 展开 | `toggle` | `toggle` | `onToggle` | `(key: string, expanded: boolean)` |
| 同步勾选 | `update:checkedKeys` | `update:checkedKeys` | `onCheckedKeysChange` | `(keys: string[])` |
| 同步展开 | `update:expandedKeys` | `update:expandedKeys` | `onExpandedKeysChange` | `(keys: string[])` |

**props**

| prop | Vue 3 | Vue 2 | React | 默认 |
|---|---|---|---|---|
| `data` | ✅ | ✅ | ✅ | `[]` |
| `showCheckbox` | ✅ | ✅ | ✅ | `false` |
| `defaultExpandAll` | ✅ | ✅ | ✅ | `false` |
| `checkedKeys`（受控） | ✅ | ✅ | ✅ | — |
| `defaultCheckedKeys` | ✅ | ✅ | ✅ | `[]` |
| `expandedKeys`（受控） | ✅ | ✅ | ✅ | — |
| `defaultExpandedKeys` | ✅ | ✅ | ✅ | `[]` |

**规则**

- `check` 的载荷统一为 **`(node, checked)`**。Vue 2 现有的 `(keys)` 与 React 现有的 `(keys, node)` 都改为 `(node, checked)` —— 键数组通过 `update:checkedKeys` 单独传递。
- Vue 2 **移除 `onCheck` prop**（它是 `check` 事件的重复通道），改为 emit `check`。
- Vue 2 **补上 `toggle` 事件**、`update:checkedKeys` / `update:expandedKeys` 事件、`expandedKeys` / `defaultExpandedKeys` props。
- React **补上 `checkedKeys` / `expandedKeys` 受控 props** 与 `onToggle` / `onCheckedKeysChange` / `onExpandedKeysChange` 回调。

### 2.3 Select（下拉选择）

| 事件 | Vue 3 | Vue 2 | React | 载荷 |
|---|---|---|---|---|
| 值变化 | `update:modelValue` + `change` | 同左 | `onChange` | `(value: string \| number)` |
| 获得焦点 | `focus` | `focus` | `onFocus` | — |
| 失去焦点 | `blur` | `blur` | `onBlur` | — |
| 清空 | `clear` | `clear` | `onClear` | — |
| 下拉显隐 | `visibleChange` | `visibleChange` | `onVisibleChange` | `(visible: boolean)` |

**规则**

- React **补上 `onFocus` / `onBlur`**。Vue 3 在下拉展开时触发 `focus`，在关闭或点击外部时触发 `blur`；过滤输入框自身的 focus / blur 同样要触发。React 侧此前完全没有这两个回调。

### 2.4 Pagination（分页）

| 事件 | Vue 3 | Vue 2 | React | 载荷 |
|---|---|---|---|---|
| 页码变化 | `update:current` + `change` | 同左 | `onChange` | `(page: number)` |
| 每页条数变化 | `update:pageSize` + **`sizeChange`** | `update:pageSize` + **`pageSizeChange`** | `onPageSizeChange` | `(pageSize: number)` |

**规则**

- 一次性事件名统一为 **`sizeChange`**。Vue 2 的 `pageSizeChange` **改名为 `sizeChange`**。
- React 的 `onPageSizeChange` **改名为 `onSizeChange`**。
- `update:pageSize` / `update:current` 三端保持同名（属平台固有差异，不改）。

### 2.5 Button（按钮）

**规则**

- 三端都支持 `click` 通知：Vue 3 / Vue 2 用 `@click` / `emit('click')`，React 用 `onClick`。
- Vue 3 目前**没有显式 emit `click`**（依赖原生 fallthrough）。行为上可用，但 API 面不一致 —— **补上显式 `click` emit**，并保证载荷是原始事件对象。
- `size` 的类型统一为 `'large' | 'middle' | 'small' | 'mini'`。React 现有的 `'medium'` **移除**。

### 2.6 ConfirmBox（确认框）

**规则**

- 组件**只通过 props 接收回调**：`onConfirm` / `onCancel` / `onClose`。
- Vue 2 现有的 `confirm` / `cancel` **emit 移除** —— 与 props 重复，且与 Vue 3 / React 不一致。
- `update:show` 三端保留（Vue 2 的 `v-model` 依赖它）。

---

## 三、回归清单

每处改动都必须有对应测试，且三端都要跑通。

| 项 | Vue 3 | Vue 2 | React |
|---|---|---|---|
| 类型检查 0 错误 | ⬜ | ⬜ | ⬜ |
| 全部测试通过 | ⬜ | ⬜ | ⬜ |
| lint 干净 | ⬜ | ⬜ | ⬜ |
| 构建产出 ESM + CSS + 字体 | ⬜ | ⬜ | ⬜ |
| 消费者冒烟：58 组件全导出 | ⬜ | ⬜ | ⬜ |
| token 校验器 0 warning | ⬜ | ⬜ | ⬜ |

---

## 四、改动清单

### Vue 2（`SimpleWidget_for_vue2`）

| 文件 | 改动 |
|---|---|
| `packages/base/upload/upload.vue` | `limit` 事件 → `exceed`，载荷改为 `(files: File[], limit: number)`；`change` 载荷改为 `File[]`；`remove` 载荷改为 `(url, index)` |
| `packages/base/tree/tree.vue` | 移除 `onCheck` prop；emit `check(node, checked)`；新增 `toggle` / `update:checkedKeys` / `update:expandedKeys`；新增 `expandedKeys` / `defaultExpandedKeys` props |
| `packages/base/pagination/pagination.vue` | `pageSizeChange` → `sizeChange` |
| `packages/base/button/button.vue` | 保持 `click` emit（已正确） |
| `packages/base/confirm-box/confirm-box.vue` | 移除 `confirm` / `cancel` emit |
| `packages/base/tree/tree-node.vue` | 配合 `toggle` 事件补 emit |
| `tests/` | 为每处改动补测试 |

### React（`SimpleWidget_for_React`）

| 文件 | 改动 |
|---|---|
| `src/components/base/upload/upload.tsx` | `onChange` 载荷 → `File[]`；`onExceed` 载荷 → `(files, limit)`；新增 `onRemove(target, index)` |
| `src/components/base/tree/tree.tsx` | `onCheck` 载荷 → `(node, checked)`；新增 `onToggle` / `onCheckedKeysChange` / `onExpandedKeysChange`；新增 `checkedKeys` / `expandedKeys` 受控 props |
| `src/components/base/tree/tree-context.ts` | context 类型同步 |
| `src/components/base/pagination/pagination.tsx` | `onPageSizeChange` → `onSizeChange` |
| `src/components/base/select/select.tsx` + `select-context.ts` | 新增 `onFocus` / `onBlur` 回调 |
| `src/components/base/button/button.tsx` | `size` 类型移除 `'medium'` |
| `src/components/base/confirm-box/confirm-box.tsx` | 无需改动（已符合） |
| `src/components/base/*/README.md` | 同步事件名 |
| `src/components/base/*/*.test.tsx` | 为每处改动补测试 |

### Vue 3（`SimpleWidget_for_vue3`）

| 文件 | 改动 |
|---|---|
| `packages/base/button/button.vue` | 补显式 `click` emit |
| `packages/base/upload/upload.vue` | 确认载荷符合规范（`change` → `File[]`） |
| `packages/base/tree/tree.vue` | 确认符合规范 |
| `packages/base/pagination/pagination.vue` | 确认符合规范 |
| `packages/base/confirm-box/confirm-box.vue` | 确认符合规范 |
| `tests/` | 为 button click 补测试 |

---

## 五、迁移影响

| 改动 | 破坏性 | 迁移方式 |
|---|---|---|
| Vue 2 `limit` → `exceed` | 是 | `@limit` → `@exceed`；载荷从「数量」变为「(files, limit)」 |
| Vue 2 `pageSizeChange` → `sizeChange` | 是 | `@pageSizeChange` → `@sizeChange` |
| Vue 2 `check` 载荷变化 | 是 | `@check="keys"` → `@check="(node, checked) => ..."` |
| Vue 2 移除 `confirm`/`cancel` emit | 是 | `@confirm` → `:on-confirm`（若曾使用） |
| React `onPageSizeChange` → `onSizeChange` | 是 | 改名 |
| React `onChange` / `onExceed` 载荷变化 | 是 | `FileList` → `File[]` |
| React `onCheck` 载荷变化 | 是 | `(keys, node)` → `(node, checked)` |
| React `size` 移除 `'medium'` | 是 | `'medium'` → `'middle'` |
| React 新增 `onFocus` / `onBlur` | 否 | 新增能力，无迁移 |

Vue 3 仅新增 `click` emit（`@click` 本就可用，**非破坏性**）。

---

## 六、自动化检查

```bash
npm run consistency:check
```

`docs/scripts/check-consistency.mjs` 读三端源码比对每个组件暴露的 API，把平台固有差异（v-model / portal / value+onChange）作为别名排除，只报真实分歧。同时检查两个已退役的值：React 的 `'medium'` 尺寸、Vue 2 的 `confirm` / `cancel` emit。

该检查已接入 `docs` 仓库的 CI —— 三端 API 一旦分叉，CI 会失败。
