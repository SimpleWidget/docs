# TreeNode

Tree node component (used within STree).

## Basic Usage

::: details Vue3

```vue
<STree :data="treeData">
  <STreeNode label="Parent">
    <STreeNode label="Child 1" />
    <STreeNode label="Child 2" />
  </STreeNode>
</STree>
```

:::

::: details Vue2

```vue
<STree :data="treeData">
  <STreeNode label="Parent">
    <STreeNode label="Child 1" />
    <STreeNode label="Child 2" />
  </STreeNode>
</STree>
```

:::

::: details React

```tsx
<STree data={treeData}>
  <STreeNode label="Parent">
    <STreeNode label="Child 1" />
    <STreeNode label="Child 2" />
  </STreeNode>
</STree>
```

:::

## Props

| Name | Description | Type | Default |
| --- | --- | --- | --- |
| `label` | Node label | `string` | - |
| `nodeKey` | Unique identifier; falls back to the label | `string \\| number` | `undefined` |
| `children` | Child nodes | `TreeNodeData[]` | `() => []` |
| `disabled` | Disabled state | `boolean` | `false` |

## API

<!-- api:start -->

### Vue 3

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `label` | `string` | - | yes |
| `nodeKey` | `string \\| number` | `undefined` |  |
| `children` | `TreeNodeData[]` | `() => []` |  |
| `disabled` | `boolean` | `false` |  |

### Vue 2

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `label` | `String` | `''` |  |
| `children` | `Array as PropType<TreeNodeData[]>` | `() => []` |  |
| `disabled` | `Boolean` | `false` |  |
| `nodeKey` | `[String, Number]` | `undefined` |  |

**Events**

| Name | Payload |
| --- | --- |
| `toggle` | `this.nodeIdentifier, expanded` |

### React

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `label` | `string` | - | yes |
| `key` | `string` | - |  |
| `disabled` | `boolean` | `false` |  |
| `children` | `ReactNode` | - |  |

<!-- api:end -->
