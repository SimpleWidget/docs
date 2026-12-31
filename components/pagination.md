# Pagination

Page navigation component.

## Basic Usage

::: details Vue3

```vue
<SPagination
  :total="100"
  v-model="currentPage"
  @change="handleChange"
/>
```

:::

::: details Vue2

```vue
<SPagination
  :total="100"
  v-model="currentPage"
  @change="handleChange"
/>
```

:::

::: details React

```tsx
<SPagination
  total={100}
  currentPage={currentPage}
  onChange={handleChange}
/>
```

:::

## Props

| Name | Description | Type | Default |
| --- | --- | --- | --- |
| `total` | Total items | `number` | - |
| `current` | Current page number | `number` | `1` |
| `pageSize` | Items per page | `number` | `10` |
| `pageSelect` | Page size options | `number[]` | `() => []` |
| `showJumpSearch` | Show the jump-to-page input | `boolean` | `false` |

## Events

| Name | Description | Vue3 | Vue2 | React |
|------|-------------|------|------|-------|
| change | Page change | `@change` | `@change` | `onChange` |
| sizeChange | Size change | `@sizeChange` | `@sizeChange` | `onSizeChange` |

## API

<!-- api:start -->

### Vue 3

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `total` | `number` | - | yes |
| `current` | `number` | `1` |  |
| `pageSize` | `number` | `10` |  |
| `pageSelect` | `number[]` | `() => []` |  |
| `showJumpSearch` | `boolean` | `false` |  |

**Events**

| Name | Payload |
| --- | --- |
| `update:current` | `value: number` |
| `change` | `value: number` |
| `update:pageSize` | `value: number` |
| `sizeChange` | `value: number` |

### Vue 2

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `total` | `Number` | - | yes |
| `current` | `Number` | `1` |  |
| `pageSize` | `Number` | `10` |  |
| `pageSelect` | `Array as PropType<number[]>` | `() => []` |  |
| `showJumpSearch` | `Boolean` | `false` |  |

**Events**

| Name | Payload |
| --- | --- |
| `update:current` | `page` |
| `change` | `page` |
| `update:pageSize` | `size` |
| `pageSizeChange` | `size` |

### React

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `total` | `number` | - | yes |
| `current` | `number` | `1` |  |
| `pageSize` | `number` | - |  |
| `pageSelect` | `number[]` | - |  |
| `showJumpSearch` | `boolean` | `false` |  |
| `onChange` | `(page: number) => void` | - |  |
| `onPageSizeChange` | `(pageSize: number) => void` | - |  |

**Events**

| Name | Payload |
| --- | --- |
| `onChange` | `(page: number) => void` |
| `onPageSizeChange` | `(pageSize: number) => void` |

<!-- api:end -->
