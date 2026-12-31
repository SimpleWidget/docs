# Notification

Global notification component.

## Basic Usage

::: details Vue3

```vue
<SNotification
  title="Notification"
  message="This is a notification"
  @close="handleClose"
/>
```

:::

::: details Vue2

```vue
<SNotification
  title="Notification"
  message="This is a notification"
  @close="handleClose"
/>
```

:::

::: details React

```tsx
<SNotification
  title="Notification"
  message="This is a notification"
  onClose={handleClose}
/>
```

:::

## Props

| Name | Description | Type | Default |
| --- | --- | --- | --- |
| `title` | Notification title | `string` | - |
| `message` | Notification content | `string` | - |
| `type` | Notification type | `'default' \\| 'primary' \\| 'success' \\| 'danger' \\| 'warning'` | `'default'` |
| `close` | Show close button | `boolean` | `false` |
| `duration` | Display duration (ms) | `number` | `2500` |
| `round` | Round style | `boolean` | `false` |
| `placement` | Position on the screen | `'top-left' \\| 'top-right' \\| 'bottom-left' \\| 'bottom-right'` | `'top-right'` |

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
| `title` | `string` | - |  |
| `message` | `string` | - |  |
| `type` | `'default' \\| 'primary' \\| 'success' \\| 'danger' \\| 'warning'` | `'default'` |  |
| `close` | `boolean` | `false` |  |
| `duration` | `number` | `2500` |  |
| `round` | `boolean` | `false` |  |
| `placement` | `'top-left' \\| 'top-right' \\| 'bottom-left' \\| 'bottom-right'` | `'top-right'` |  |

**Events**

| Name | Payload |
| --- | --- |
| `close` | - |

### Vue 2

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `title` | `String` | `''` |  |
| `message` | `String` | `''` |  |
| `type` | `String` | `'default'` |  |
| `close` | `Boolean` | `false` |  |
| `duration` | `Number` | `2500` |  |
| `round` | `Boolean` | `false` |  |
| `placement` | `String` | `'top-right'` |  |

**Events**

| Name | Payload |
| --- | --- |
| `close` | - |

### React

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `title` | `string` | `''` |  |
| `message` | `React.ReactNode` | `''` |  |
| `type` | `NotificationType` | `'default'` |  |
| `close` | `boolean` | `false` |  |
| `duration` | `number` | `2500` |  |
| `round` | `boolean` | `false` |  |
| `placement` | `NotificationPlacement` | `'top-right'` |  |
| `onClose` | `() => void` | - |  |

**Events**

| Name | Payload |
| --- | --- |
| `onClose` | `() => void` |

<!-- api:end -->
