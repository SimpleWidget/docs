# Ripple

Ripple effect component.

## Basic Usage

::: details Vue3

```vue
<SRipple color="rgba(255,255,255,0.3)">
  <div>Click me</div>
</SRipple>
```

:::

::: details Vue2

```vue
<SRipple color="rgba(255,255,255,0.3)">
  <div>Click me</div>
</SRipple>
```

:::

::: details React

```tsx
<SRipple color="rgba(255,255,255,0.3)">
  <div>Click me</div>
</SRipple>
```

:::

## Props

| Name | Description | Type | Default |
| --- | --- | --- | --- |
| `ripplesColor` | Ripple color | `string` | `''` |
| `duration` | Animation duration (ms) | `number` | `400` |
| `type` | Ripple color preset | `'default' \\| 'primary' \\| 'success' \\| 'danger' \\| 'warning' \\| 'info'` | `'default'` |
| `disabled` | Disabled state | `boolean` | `false` |
| `startOpacity` | Opacity at the start of the animation | `number` | `0.6` |
| `endOpacity` | Opacity at the end of the animation | `number` | `0` |

## API

<!-- api:start -->

### Vue 3

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `ripplesColor` | `string` | `''` |  |
| `duration` | `number` | `400` |  |
| `type` | `'default' \\| 'primary' \\| 'success' \\| 'danger' \\| 'warning' \\| 'info'` | `'default'` |  |
| `disabled` | `boolean` | `false` |  |
| `startOpacity` | `number` | `0.6` |  |
| `endOpacity` | `number` | `0` |  |

### Vue 2

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `ripplesColor` | `String` | `''` |  |
| `duration` | `Number` | `400` |  |
| `type` | `String` | `'default'` |  |
| `disabled` | `Boolean` | `false` |  |
| `startOpacity` | `Number` | `0.6` |  |
| `endOpacity` | `Number` | `0` |  |

### React

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `ripplesColor` | `string` | `''` |  |
| `duration` | `number` | `400` |  |
| `type` | `RippleType` | `'default'` |  |
| `disabled` | `boolean` | `false` |  |
| `startOpacity` | `number` | `0.6` |  |
| `endOpacity` | `number` | `0` |  |
| `children` | `React.ReactNode` | - |  |

<!-- api:end -->
