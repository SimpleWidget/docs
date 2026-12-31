# ImagePreview

Image preview component.

## Basic Usage

::: details Vue3

```vue
<SImagePreview :src="imageSrc" />
```

:::

::: details Vue2

```vue
<SImagePreview :src="imageSrc" />
```

:::

::: details React

```tsx
<SImagePreview src={imageSrc} />
```

:::

## Props

| Name | Description | Type | Default |
| --- | --- | --- | --- |
| `src` | Image URL | `string` | - |

## Events

| Name | Description | Vue3 | Vue2 | React |
|------|-------------|------|------|-------|
| close | Close event | `@close` | `@close` | `onClose` |

## API

<!-- api:start -->

### Vue 3

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `src` | `string` | - |  |

### Vue 2

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `src` | `String` | `''` |  |

### React

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `src` | `string` | `''` |  |

<!-- api:end -->
