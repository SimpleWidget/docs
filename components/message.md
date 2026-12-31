# Message

Global message notification.

## Basic Usage

::: details Vue3

```vue
<SMessage type="success" message="Success!" />
<SMessage type="error" message="Error!" />
```

:::

::: details Vue2

```vue
<SMessage type="success" message="Success!" />
<SMessage type="error" message="Error!" />
```

:::

::: details React

```tsx
<SMessage type="success" message="Success!" />
<SMessage type="error" message="Error!" />
```

:::

## Function Call

::: details Vue3

```ts
SMessage.success('Operation successful')
SMessage.error('Error occurred')
```

:::

::: details Vue2

```ts
SMessage.success('Operation successful')
SMessage.error('Error occurred')
```

:::

::: details React

```tsx
import { SMessage } from 'simplewidget-react'

SMessage.success('Operation successful')
SMessage.error('Error occurred')
```

:::

## Props

| Name | Description | Type | Default |
| --- | --- | --- | --- |
| `message` | Message content | `string \\| object` | - |
| `type` | Message type | `'default' \\| 'primary' \\| 'success' \\| 'danger' \\| 'warning'` | `'default'` |
| `close` | Show close button | `boolean` | `false` |
| `duration` | Display duration (ms) | `number` | `2500` |
| `round` | Round style | `boolean` | `false` |
| `placement` | Position on the screen | `'top' \\| 'top-left' \\| 'top-right' \\| 'bottom' \\| 'bottom-left' \\| 'bottom-right'` | `'top'` |

## API

<!-- api:start -->

### Vue 3

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `message` | `string \\| object` | - |  |
| `type` | `'default' \\| 'primary' \\| 'success' \\| 'danger' \\| 'warning'` | `'default'` |  |
| `close` | `boolean` | `false` |  |
| `duration` | `number` | `2500` |  |
| `round` | `boolean` | `false` |  |
| `placement` | `'top' \\| 'top-left' \\| 'top-right' \\| 'bottom' \\| 'bottom-left' \\| 'bottom-right'` | `'top'` |  |

**Events**

| Name | Payload |
| --- | --- |
| `close` | - |

### Vue 2

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `message` | `[String, Object]` | `''` |  |
| `type` | `String` | `'default'` |  |
| `close` | `Boolean` | `false` |  |
| `duration` | `Number` | `2500` |  |
| `round` | `Boolean` | `false` |  |
| `placement` | `String` | `'top'` |  |

**Events**

| Name | Payload |
| --- | --- |
| `close` | - |

### React

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `message` | `React.ReactNode` | `''` |  |
| `type` | `MessageType` | `'default'` |  |
| `close` | `boolean` | `false` |  |
| `duration` | `number` | `2500` |  |
| `round` | `boolean` | `false` |  |
| `placement` | `MessagePlacement` | `'top'` |  |
| `onClose` | `() => void` | - |  |

**Events**

| Name | Payload |
| --- | --- |
| `onClose` | `() => void` |

<!-- api:end -->
