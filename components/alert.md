# Alert

Display important messages to users.

## Basic Usage

::: details Vue3

```vue
<SAlert type="success">Success message</SAlert>
<SAlert type="warning">Warning message</SAlert>
<SAlert type="error">Error message</SAlert>
```

:::

::: details Vue2

```vue
<SAlert type="success">Success message</SAlert>
<SAlert type="warning">Warning message</SAlert>
<SAlert type="error">Error message</SAlert>
```

:::

::: details React

```tsx
<SAlert type="success">Success message</SAlert>
<SAlert type="warning">Warning message</SAlert>
<SAlert type="error">Error message</SAlert>
```

:::

## Props

| Name | Description | Type | Default |
| --- | --- | --- | --- |
| `type` | Alert type | `'default' \\| 'primary' \\| 'success' \\| 'danger' \\| 'warning' \\| 'info'` | `'default'` |
| `title` | Alert title | `string` | - |
| `close` | Show close button | `boolean` | `false` |
| `simple` | Simple style | `boolean` | `false` |
| `center` | Center the content | `boolean` | `false` |
| `round` | Round style | `boolean` | `false` |
| `fixed` | Fixed position | `boolean` | `false` |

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
| `type` | `'default' \\| 'primary' \\| 'success' \\| 'danger' \\| 'warning' \\| 'info'` | `'default'` |  |
| `title` | `string` | - |  |
| `close` | `boolean` | `false` |  |
| `simple` | `boolean` | `false` |  |
| `center` | `boolean` | `false` |  |
| `round` | `boolean` | `false` |  |
| `fixed` | `boolean` | `false` |  |

### Vue 2

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `type` | `String` | `'default'` |  |
| `title` | `String` | `undefined` |  |
| `close` | `Boolean` | `false` |  |
| `simple` | `Boolean` | `false` |  |
| `center` | `Boolean` | `false` |  |
| `round` | `Boolean` | `false` |  |
| `fixed` | `Boolean` | `false` |  |

**Events**

| Name | Payload |
| --- | --- |
| `close` | - |

### React

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `type` | `'default' \| 'primary' \| 'success' \| 'danger' \| 'warning' \| 'info'` | `'default'` |  |
| `title` | `string` | - |  |
| `close` | `boolean` | `false` |  |
| `simple` | `boolean` | `false` |  |
| `center` | `boolean` | `false` |  |
| `round` | `boolean` | `false` |  |
| `fixed` | `boolean` | `false` |  |
| `children` | `React.ReactNode` | - |  |
| `onClose` | `() => void` | - |  |

**Events**

| Name | Payload |
| --- | --- |
| `onClose` | `() => void` |

<!-- api:end -->
