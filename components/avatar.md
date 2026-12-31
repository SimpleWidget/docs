# Avatar

Display user avatar or fallback.

## Basic Usage

::: details Vue3

```vue
<SAvatar src="https://example.com/avatar.jpg" />
<SAvatar name="John Doe" />
```

:::

::: details Vue2

```vue
<SAvatar src="https://example.com/avatar.jpg" />
<SAvatar name="John Doe" />
```

:::

::: details React

```tsx
<SAvatar src="https://example.com/avatar.jpg" />
<SAvatar name="John Doe" />
```

:::

## Props

| Name | Description | Type | Default |
| --- | --- | --- | --- |
| `src` | Image URL | `string` | - |
| `alt` | Alt text | `string` | - |
| `size` | Avatar size | `'large' \\| 'middle' \\| 'small' \\| 'mini' \\| number` | `'middle'` |
| `round` | Round style | `boolean` | `false` |
| `fit` | Object-fit mode | `'cover' \\| 'contain' \\| 'fill' \\| 'none'` | `'cover'` |
| `text` | Text shown when no image is available | `string` | - |

## Events

| Name | Description | Vue3 | Vue2 | React |
|------|-------------|------|------|-------|
| error | Image error | `@error` | `@error` | `onError` |

## API

<!-- api:start -->

### Vue 3

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `src` | `string` | - |  |
| `alt` | `string` | - |  |
| `size` | `'large' \\| 'middle' \\| 'small' \\| 'mini' \\| number` | `'middle'` |  |
| `round` | `boolean` | `false` |  |
| `fit` | `'cover' \\| 'contain' \\| 'fill' \\| 'none'` | `'cover'` |  |
| `text` | `string` | - |  |

### Vue 2

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `src` | `String` | `''` |  |
| `alt` | `String` | `''` |  |
| `size` | `[String, Number]` | `'middle'` |  |
| `round` | `Boolean` | `false` |  |
| `fit` | `String` | `'cover'` |  |
| `text` | `String` | `''` |  |

### React

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `src` | `string` | `''` |  |
| `alt` | `string` | `''` |  |
| `size` | `'large' \| 'middle' \| 'small' \| 'mini' \| number` | `'middle'` |  |
| `round` | `boolean` | `false` |  |
| `fit` | `'cover' \| 'contain' \| 'fill' \| 'none'` | `'cover'` |  |
| `text` | `string` | `''` |  |

<!-- api:end -->
