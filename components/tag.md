# Tag

Tags are used to categorize or mark items.

## Basic Usage

::: details Vue3

```vue
<STag type="primary">Primary</STag>
<STag type="success">Success</STag>
<STag type="danger">Danger</STag>
```

:::

::: details Vue2

```vue
<STag type="primary">Primary</STag>
<STag type="success">Success</STag>
<STag type="danger">Danger</STag>
```

:::

::: details React

```tsx
<STag type="primary">Primary</STag>
<STag type="success">Success</STag>
<STag type="danger">Danger</STag>
```

:::

## Props

| Name | Description | Type | Default |
| --- | --- | --- | --- |
| `type` | Tag type | `'primary' \\| 'success' \\| 'warning' \\| 'danger' \\| 'info' \\| 'default'` | `'primary'` |
| `size` | Tag size | `'large' \\| 'middle' \\| 'small' \\| 'mini'` | `'middle'` |
| `close` | Show close button | `boolean` | `false` |
| `round` | Round style | `boolean` | `false` |
| `simple` | Simple style | `boolean` | `false` |
| `block` | Block display | `boolean` | `false` |
| `line` | Line style | `boolean` | `false` |
| `background` | Background color | `string` | - |
| `color` | Text color | `string` | - |
| `onClose` | Called when the close icon is clicked | `(e: MouseEvent) => void` | - |
| `onClick` | Called when the tag is clicked | `(e: MouseEvent) => void` | - |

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
| `type` | `'primary' \\| 'success' \\| 'warning' \\| 'danger' \\| 'info' \\| 'default'` | `'primary'` |  |
| `size` | `'large' \\| 'middle' \\| 'small' \\| 'mini'` | `'middle'` |  |
| `close` | `boolean` | `false` |  |
| `round` | `boolean` | `false` |  |
| `simple` | `boolean` | `false` |  |
| `block` | `boolean` | `false` |  |
| `line` | `boolean` | `false` |  |
| `background` | `string` | - |  |
| `color` | `string` | - |  |
| `onClose` | `(e: MouseEvent) => void` | - |  |
| `onClick` | `(e: MouseEvent) => void` | - |  |

**Events**

| Name | Payload |
| --- | --- |
| `close` | `event: MouseEvent` |
| `click` | `event: MouseEvent` |

### Vue 2

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `type` | `String` | `'primary'` |  |
| `size` | `String` | `'middle'` |  |
| `close` | `Boolean` | `false` |  |
| `round` | `Boolean` | `false` |  |
| `simple` | `Boolean` | `false` |  |
| `block` | `Boolean` | `false` |  |
| `line` | `Boolean` | `false` |  |
| `background` | `String` | `undefined` |  |
| `color` | `String` | `undefined` |  |
| `onClick` | `Function as PropType<(e: MouseEvent) => void>` | `undefined` |  |
| `onClose` | `Function as PropType<(e: MouseEvent) => void>` | `undefined` |  |

**Events**

| Name | Payload |
| --- | --- |
| `close` | `e` |
| `click` | `e` |

### React

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `type` | `TagType` | `'primary'` |  |
| `size` | `TagSize` | `'middle'` |  |
| `close` | `boolean` | `false` |  |
| `round` | `boolean` | `false` |  |
| `simple` | `boolean` | `false` |  |
| `block` | `boolean` | `false` |  |
| `line` | `boolean` | `false` |  |
| `background` | `string` | - |  |
| `color` | `string` | - |  |
| `children` | `React.ReactNode` | - |  |
| `onClose` | `(e: React.MouseEvent) => void` | - |  |
| `onClick` | `(e: React.MouseEvent) => void` | - |  |

**Events**

| Name | Payload |
| --- | --- |
| `onClose` | `(e: React.MouseEvent) => void` |
| `onClick` | `(e: React.MouseEvent) => void` |

<!-- api:end -->
