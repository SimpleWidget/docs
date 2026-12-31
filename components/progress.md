# Progress

Progress indicator component.

## Basic Usage

::: details Vue3

```vue
<SProgress :percentage="50" />
<SProgress :percentage="80" type="circle" />
```

:::

::: details Vue2

```vue
<SProgress :percentage="50" />
<SProgress :percentage="80" type="circle" />
```

:::

::: details React

```tsx
<SProgress percentage={50} />
<SProgress percentage={80} type="circle" />
```

:::

## Props

| Name | Description | Type | Default |
| --- | --- | --- | --- |
| `percentage` | Progress percentage | `number` | `0` |
| `type` | Progress type | `'default' \\| 'primary' \\| 'success' \\| 'danger' \\| 'warning' \\| 'info'` | `'primary'` |
| `height` | Bar height | `string \\| number` | - |
| `showText` | Show the percentage text | `boolean` | `true` |
| `stripe` | Striped bar | `boolean` | `false` |

## API

<!-- api:start -->

### Vue 3

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `percentage` | `number` | `0` |  |
| `type` | `'default' \\| 'primary' \\| 'success' \\| 'danger' \\| 'warning' \\| 'info'` | `'primary'` |  |
| `height` | `string \\| number` | - |  |
| `showText` | `boolean` | `true` |  |
| `stripe` | `boolean` | `false` |  |

### Vue 2

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `percentage` | `Number` | `0` |  |
| `type` | `String` | `'primary'` |  |
| `height` | `[String, Number]` | `undefined` |  |
| `showText` | `Boolean` | `true` |  |
| `stripe` | `Boolean` | `false` |  |

### React

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `percentage` | `number` | `0` |  |
| `type` | `'default' \| 'primary' \| 'success' \| 'danger' \| 'warning' \| 'info'` | `'primary'` |  |
| `height` | `string \| number` | - |  |
| `showText` | `boolean` | `true` |  |
| `stripe` | `boolean` | `false` |  |

<!-- api:end -->
