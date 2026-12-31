# Image

Image display component.

## Basic Usage

::: details Vue3

```vue
<SImage src="https://example.com/image.jpg" />
```

:::

::: details Vue2

```vue
<SImage src="https://example.com/image.jpg" />
```

:::

::: details React

```tsx
<SImage src="https://example.com/image.jpg" />
```

:::

## Props

| Name | Description | Type | Default |
| --- | --- | --- | --- |
| `src` | Image URL | `string` | - |
| `alt` | Alt text | `string` | - |
| `width` | Image width | `string \\| number` | - |
| `height` | Image height | `string \\| number` | - |
| `fit` | Object-fit mode | `'cover' \\| 'contain' \\| 'fill' \\| 'none'` | `'cover'` |
| `round` | Round style | `boolean` | `false` |
| `block` | Block display | `boolean` | `false` |

## Events

| Name | Description | Vue3 | Vue2 | React |
|------|-------------|------|------|-------|
| load | Image loaded | `@load` | `@load` | `onLoad` |
| error | Load error | `@error` | `@error` | `onError` |

## API

<!-- api:start -->

### Vue 3

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `src` | `string` | - |  |
| `alt` | `string` | - |  |
| `width` | `string \\| number` | - |  |
| `height` | `string \\| number` | - |  |
| `fit` | `'cover' \\| 'contain' \\| 'fill' \\| 'none'` | `'cover'` |  |
| `round` | `boolean` | `false` |  |
| `block` | `boolean` | `false` |  |

### Vue 2

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `src` | `String` | `''` |  |
| `alt` | `String` | `''` |  |
| `width` | `[String, Number]` | `undefined` |  |
| `height` | `[String, Number]` | `undefined` |  |
| `fit` | `String` | `'cover'` |  |
| `round` | `Boolean` | `false` |  |
| `block` | `Boolean` | `false` |  |

### React

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `src` | `string` | `''` |  |
| `alt` | `string` | `''` |  |
| `width` | `string \| number` | - |  |
| `height` | `string \| number` | - |  |
| `fit` | `'cover' \| 'contain' \| 'fill' \| 'none'` | `'cover'` |  |
| `round` | `boolean` | `false` |  |
| `block` | `boolean` | `false` |  |
| `children` | `React.ReactNode` | - |  |

<!-- api:end -->
