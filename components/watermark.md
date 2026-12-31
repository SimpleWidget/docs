# Watermark

Watermark overlay component.

## Basic Usage

::: details Vue3

```vue
<SWatermark content="Watermark text" />
```

:::

::: details Vue2

```vue
<SWatermark content="Watermark text" />
```

:::

::: details React

```tsx
<SWatermark content="Watermark text" />
```

:::

## Props

| Name | Description | Type | Default |
| --- | --- | --- | --- |
| `text` | Watermark text | `string` | `'watermark'` |
| `gap` | Watermark spacing (px) | `number` | `20` |
| `color` | Watermark color | `string` | `''` |
| `fontSize` | Watermark font size (px) | `number` | `14` |

## API

<!-- api:start -->

### Vue 3

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `text` | `string` | `'watermark'` |  |
| `gap` | `number` | `20` |  |
| `color` | `string` | `''` |  |
| `fontSize` | `number` | `14` |  |

### Vue 2

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `text` | `String` | `'watermark'` |  |
| `gap` | `Number` | `20` |  |

### React

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `text` | `string` | `'watermark'` |  |
| `gap` | `number` | `20` |  |
| `children` | `React.ReactNode` | - |  |

<!-- api:end -->
