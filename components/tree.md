# Tree

Tree structure component.

## Basic Usage

::: details Vue3

```vue
<STree
  :data="treeData"
  :expandedKeys="expandedKeys"
  @select="handleSelect"
  @toggle="handleToggle"
/>
```

:::

::: details Vue2

```vue
<STree
  :data="treeData"
  :expandedKeys="expandedKeys"
  @select="handleSelect"
  @toggle="handleToggle"
/>
```

:::

::: details React

```tsx
<STree
  data={treeData}
  expandedKeys={expandedKeys}
  onSelect={handleSelect}
  onToggle={handleToggle}
/>
```

:::

## Props

| Name | Description | Type | Default |
| --- | --- | --- | --- |
| `data` | Tree data | `TreeNodeData[]` | `() => []` |
| `showCheckbox` | Show checkboxes | `boolean` | `false` |
| `defaultExpandAll` | Expand all nodes by default | `boolean` | `false` |
| `checkedKeys` | Checked node keys | `string[]` | - |
| `defaultCheckedKeys` | Initially checked node keys | `string[]` | - |
| `expandedKeys` | Expanded keys | `string[]` | - |
| `defaultExpandedKeys` | Initially expanded node keys | `string[]` | - |

## Events

| Name | Description | Vue3 | Vue2 | React |
|------|-------------|------|------|-------|
| select | Node selection | `@select` | `@select` | `onSelect` |
| toggle | Expand/collapse | `@toggle` | `@toggle` | `onToggle` |

## API

<!-- api:start -->

### Vue 3

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `data` | `TreeNodeData[]` | `() => []` |  |
| `showCheckbox` | `boolean` | `false` |  |
| `defaultExpandAll` | `boolean` | `false` |  |
| `checkedKeys` | `string[]` | - |  |
| `defaultCheckedKeys` | `string[]` | - |  |
| `expandedKeys` | `string[]` | - |  |
| `defaultExpandedKeys` | `string[]` | - |  |

**Events**

| Name | Payload |
| --- | --- |
| `select` | `node: TreeNodeData` |
| `toggle` | `key: string, expanded: boolean` |
| `check` | `node: TreeNodeData, checked: boolean` |
| `update:checkedKeys` | `value: string[]` |
| `update:expandedKeys` | `value: string[]` |

### Vue 2

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `data` | `Array as PropType<TreeNodeData[]>` | `() => []` |  |
| `showCheckbox` | `Boolean` | `false` |  |
| `defaultExpandAll` | `Boolean` | `false` |  |
| `checkedKeys` | `Array as PropType<string[]>` | `undefined` |  |
| `defaultCheckedKeys` | `Array as PropType<string[]>` | `() => []` |  |
| `expandedKeys` | `Array as PropType<string[]>` | `undefined` |  |
| `defaultExpandedKeys` | `Array as PropType<string[]>` | `() => []` |  |

**Events**

| Name | Payload |
| --- | --- |
| `update:expandedKeys` | `[...this.expandedKeyList]` |
| `toggle` | `key, !wasExpanded` |
| `update:checkedKeys` | `[...this.checkedKeyList]` |
| `check` | `node, checked` |
| `select` | `node` |

### React

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `data` | `TreeNodeData[]` | `[]` |  |
| `showCheckbox` | `boolean` | `false` |  |
| `defaultExpandAll` | `boolean` | `false` |  |
| `checkedKeys` | `string[]` | - |  |
| `defaultCheckedKeys` | `string[]` | `[]` |  |
| `expandedKeys` | `string[]` | - |  |
| `defaultExpandedKeys` | `string[]` | `[]` |  |
| `onSelect` | `(node: TreeNodeData) => void` | - |  |
| `onCheck` | `(node: TreeNodeData, checked: boolean) => void` | - |  |
| `onToggle` | `(key: string, expanded: boolean) => void` | - |  |
| `onCheckedKeysChange` | `(keys: string[]) => void` | - |  |
| `onExpandedKeysChange` | `(keys: string[]) => void` | - |  |
| `children` | `React.ReactNode` | - |  |

**Events**

| Name | Payload |
| --- | --- |
| `onSelect` | `(node: TreeNodeData) => void` |
| `onCheck` | `(node: TreeNodeData, checked: boolean) => void` |
| `onToggle` | `(key: string, expanded: boolean) => void` |
| `onCheckedKeysChange` | `(keys: string[]) => void` |
| `onExpandedKeysChange` | `(keys: string[]) => void` |

<!-- api:end -->
