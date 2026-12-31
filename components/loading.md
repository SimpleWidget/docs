# Loading

Loading state component.

## Basic Usage

::: details Vue3

```vue
<SLoading :visible="loading" text="Loading…" />
```

:::

::: details Vue2

```vue
<SLoading :visible="loading" text="Loading…" />
```

:::

::: details React

```tsx
<SLoading visible={loading} text="Loading…" />
```

:::

## Fullscreen

::: details Vue3

```vue
<SLoading fullscreen />
```

:::

::: details Vue2

```vue
<SLoading fullscreen />
```

:::

::: details React

```tsx
<SLoading fullscreen />
```

:::

## Props

| Name | Description | Type | Default |
| --- | --- | --- | --- |
| `visible` | Show the loading indicator | `boolean` | `false` |
| `text` | Loading text | `string` | - |
| `color` | Spinner color | `string` | - |
| `fullscreen` | Full screen loading | `boolean` | `false` |
| `background` | Background color | `string` | - |

## API

<!-- api:start -->

### Vue 3

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `visible` | `boolean` | `false` |  |
| `text` | `string` | - |  |
| `color` | `string` | - |  |
| `fullscreen` | `boolean` | `false` |  |
| `background` | `string` | - |  |

### Vue 2

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `visible` | `Boolean` | `false` |  |
| `text` | `String` | `''` |  |
| `color` | `String` | `''` |  |
| `fullscreen` | `Boolean` | `false` |  |
| `background` | `String` | `''` |  |

### React

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `visible` | `boolean` | `false` |  |
| `text` | `string` | `''` |  |
| `color` | `string` | `''` |  |
| `fullscreen` | `boolean` | `false` |  |
| `background` | `string` | `''` |  |

<!-- api:end -->
