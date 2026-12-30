# Link

Text link component.

## Basic Usage

::: details Vue3

```vue
<SLink href="https://example.com">Link</SLink>
<SLink type="primary">Primary Link</SLink>
```

:::

::: details Vue2

```vue
<SLink href="https://example.com">Link</SLink>
<SLink type="primary">Primary Link</SLink>
```

:::

::: details React

```tsx
<SLink href="https://example.com">Link</SLink>
<SLink type="primary">Primary Link</SLink>
```

:::

## Props

| Name | Description | Type | Default |
|------|-------------|------|---------|
| href | Link URL | `string` | - |
| type | Link type | `'default' \| 'primary' \| 'success' \| 'warning' \| 'error'` | `'default'` |
| disabled | Disabled state | `boolean` | `false` |

## API

<!-- api:start -->

### Vue 3

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `type` | `'primary' \\| 'success' \\| 'warning' \\| 'danger' \\| 'info'` | `'primary'` |  |
| `underline` | `'always' \\| 'hover' \\| 'never'` | `'hover'` |  |
| `disabled` | `boolean` | `false` |  |
| `href` | `string` | - |  |

### Vue 2

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `type` | `String` | `'primary'` |  |
| `underline` | `String` | `'hover'` |  |
| `disabled` | `Boolean` | `false` |  |
| `href` | `String` | `''` |  |

### React

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `type` | `LinkType` | `'primary'` |  |
| `underline` | `LinkUnderline` | `'hover'` |  |
| `disabled` | `boolean` | `false` |  |
| `href` | `string` | `''` |  |
| `children` | `React.ReactNode` | - |  |

<!-- api:end -->
