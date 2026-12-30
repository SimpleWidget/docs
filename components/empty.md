# Empty

Empty state display.

## Basic Usage

::: details Vue3

```vue
<SEmpty description="No data" />
```

:::

::: details Vue2

```vue
<SEmpty description="No data" />
```

:::

::: details React

```tsx
<SEmpty description="No data" />
```

:::

## Props

| Name | Description | Type | Default |
|------|-------------|------|---------|
| image | Custom image URL | `string` | - |
| description | Description text | `string` | `'No data'` |

## API

<!-- api:start -->

### Vue 3

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `content` | `string` | - |  |
| `imageSize` | `string \\| number` | `60` |  |

### Vue 2

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `content` | `String` | `''` |  |
| `imageSize` | `[String, Number]` | `60` |  |

### React

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `content` | `string` | `''` |  |
| `imageSize` | `string \| number` | `60` |  |
| `children` | `React.ReactNode` | - |  |
| `footer` | `React.ReactNode` | - |  |

<!-- api:end -->
