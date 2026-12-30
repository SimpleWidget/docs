# ConfirmBox

Confirmation dialog.

## Basic Usage

::: details Vue3

```vue
<SConfirmBox
  title="Confirm"
  message="Are you sure?"
  @confirm="handleConfirm"
  @cancel="handleCancel"
/>
```

:::

::: details Vue2

```vue
<SConfirmBox
  title="Confirm"
  message="Are you sure?"
  @confirm="handleConfirm"
  @cancel="handleCancel"
/>
```

:::

::: details React

```tsx
<SConfirmBox
  title="Confirm"
  message="Are you sure?"
  onConfirm={handleConfirm}
  onCancel={handleCancel}
/>
```

:::

## Props

| Name | Description | Type | Default |
|------|-------------|------|---------|
| title | Dialog title | `string` | `'Confirm'` |
| message | Dialog message | `string` | - |
| type | Dialog type | `'warning' \| 'danger' \| 'info'` | `'warning'` |

## Events

| Name | Description | Vue3 | Vue2 | React |
|------|-------------|------|------|-------|
| confirm | Confirm event | `@confirm` | `@confirm` | `onConfirm` |
| cancel | Cancel event | `@cancel` | `@cancel` | `onCancel` |

## API

<!-- api:start -->

### Vue 3

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `show` | `boolean` | `false` |  |
| `title` | `string` | - |  |
| `content` | `string` | - |  |
| `confirmText` | `string` | `'确定'` |  |
| `cancelText` | `string` | `'取消'` |  |
| `onConfirm` | `() => void \\| Promise<void>` | - |  |
| `onCancel` | `() => void \\| Promise<void>` | - |  |
| `onClose` | `() => void` | - |  |

**Events**

| Name | Payload |
| --- | --- |
| `update:show` | `value: boolean` |

### Vue 2

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `show` | `Boolean` | `false` |  |
| `title` | `String` | `''` |  |
| `content` | `String` | `''` |  |
| `confirmText` | `String` | `'确定'` |  |
| `cancelText` | `String` | `'取消'` |  |
| `onConfirm` | `Function as PropType<() => void \\| Promise<void>>` | `undefined` |  |
| `onCancel` | `Function as PropType<() => void \\| Promise<void>>` | `undefined` |  |
| `onClose` | `Function as PropType<() => void>` | `undefined` |  |

**Events**

| Name | Payload |
| --- | --- |
| `update:show` | `false` |
| `confirm` | - |
| `cancel` | - |

### React

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `show` | `boolean` | `false` |  |
| `title` | `string` | `''` |  |
| `content` | `string` | `''` |  |
| `confirmText` | `string` | `'确定'` |  |
| `cancelText` | `string` | `'取消'` |  |
| `onConfirm` | `() => void \| Promise<void>` | - |  |
| `onCancel` | `() => void \| Promise<void>` | - |  |
| `onClose` | `() => void` | - |  |

**Events**

| Name | Payload |
| --- | --- |
| `onConfirm` | `() => void \| Promise<void>` |
| `onCancel` | `() => void \| Promise<void>` |
| `onClose` | `() => void` |

<!-- api:end -->
