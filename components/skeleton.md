# Skeleton

Loading skeleton component.

## Basic Usage

::: details Vue3

```vue
<SSkeleton :rows="5" animated />
```

:::

::: details Vue2

```vue
<SSkeleton :rows="5" animated />
```

:::

::: details React

```tsx
<SSkeleton rows={5} animated />
```

:::

## Props

| Name | Description | Type | Default |
| --- | --- | --- | --- |
| `variant` | Skeleton variant | `'text' \\| 'circular' \\| 'rectangular'` | `'text'` |
| `width` | Placeholder width | `string \\| number` | `'100%'` |
| `height` | Placeholder height | `string \\| number` | `'16px'` |
| `lines` | Number of rows | `number` | `1` |
| `active` | Animated loading state | `boolean` | `true` |

## API

<!-- api:start -->

### Vue 3

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `variant` | `'text' \\| 'circular' \\| 'rectangular'` | `'text'` |  |
| `width` | `string \\| number` | `'100%'` |  |
| `height` | `string \\| number` | `'16px'` |  |
| `lines` | `number` | `1` |  |
| `active` | `boolean` | `true` |  |

### Vue 2

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `variant` | `String` | `'text'` |  |
| `width` | `[String, Number]` | `'100%'` |  |
| `height` | `[String, Number]` | `'16px'` |  |
| `lines` | `Number` | `1` |  |
| `active` | `Boolean` | `true` |  |

### React

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `variant` | `'text' \| 'circular' \| 'rectangular'` | `'text'` |  |
| `width` | `string \| number` | `'100%'` |  |
| `height` | `string \| number` | `'16px'` |  |
| `lines` | `number` | `1` |  |
| `active` | `boolean` | `true` |  |

<!-- api:end -->
