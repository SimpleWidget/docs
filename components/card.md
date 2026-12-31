# Card

Container for grouped content.

## Basic Usage

::: details Vue3

```vue
<SCard title="Card Title">
  <div>Card content</div>
</SCard>
```

:::

::: details Vue2

```vue
<SCard title="Card Title">
  <div>Card content</div>
</SCard>
```

:::

::: details React

```tsx
<SCard title="Card Title">
  <div>Card content</div>
</SCard>
```

:::

## Props

| Name | Description | Type | Default |
| --- | --- | --- | --- |
| `title` | Card title | `string` | - |
| `round` | Round style | `boolean` | `false` |
| `padding` | Body padding | `string \\| number` | `16` |
| `shadow` | Shadow style | `'hover' \\| 'always'` | - |
| `close` | Show close button | `boolean` | `false` |
| `titleBold` | Bold title | `boolean` | `false` |

## Slots

| Name | Vue3 | Vue2 | React |
|------|------|------|-------|
| default | `#default` | `slot="default"` | children |
| header | `#header` | `slot="header"` | header prop |

## API

<!-- api:start -->

### Vue 3

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `title` | `string` | - |  |
| `round` | `boolean` | `false` |  |
| `padding` | `string \\| number` | `16` |  |
| `shadow` | `'hover' \\| 'always'` | - |  |
| `close` | `boolean` | `false` |  |
| `titleBold` | `boolean` | `false` |  |

**Events**

| Name | Payload |
| --- | --- |
| `close` | - |

### Vue 2

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `title` | `String` | `''` |  |
| `round` | `Boolean` | `false` |  |
| `padding` | `[String, Number]` | `16` |  |
| `shadow` | `String` | `''` |  |
| `close` | `Boolean` | `false` |  |
| `titleBold` | `Boolean` | `false` |  |

**Events**

| Name | Payload |
| --- | --- |
| `close` | - |

### React

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `title` | `string` | `''` |  |
| `round` | `boolean` | `false` |  |
| `padding` | `string \| number` | `16` |  |
| `shadow` | `'hover' \| 'always'` | `''` |  |
| `close` | `boolean` | `false` |  |
| `titleBold` | `boolean` | `false` |  |
| `children` | `React.ReactNode` | - |  |
| `onClose` | `() => void` | - |  |

**Events**

| Name | Payload |
| --- | --- |
| `onClose` | `() => void` |

<!-- api:end -->
