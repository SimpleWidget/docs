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
|------|-------------|------|---------|
| content | Watermark text | `string` | - |
| width | Watermark width | `number` | `200` |
| height | Watermark height | `number` | `100` |
| opacity | Watermark opacity | `number` | `0.2` |
| color | Watermark color | `string` | `'#000'` |
| rotate | Rotation angle | `number` | `-45` |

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
