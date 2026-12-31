# Dialog

Modal dialog component.

## Basic Usage

::: details Vue3

```vue
<SDialog v-model:visible="visible" title="Dialog Title">
  <div>Dialog content</div>
  <template #footer>
    <SButton @click="visible = false">Cancel</SButton>
    <SButton type="primary" @click="handleConfirm">Confirm</SButton>
  </template>
</SDialog>
```

:::

::: details Vue2

```vue
<SDialog v-model:visible="visible" title="Dialog Title">
  <div>Dialog content</div>
  <template slot="footer">
    <SButton @click="visible = false">Cancel</SButton>
    <SButton type="primary" @click="handleConfirm">Confirm</SButton>
  </template>
</SDialog>
```

:::

::: details React

```tsx
<SDialog visible={visible} onClose={() => setVisible(false)} title="Dialog Title">
  <div>Dialog content</div>
  <div className="dialog-footer">
    <SButton onClick={() => setVisible(false)}>Cancel</SButton>
    <SButton type="primary" onClick={handleConfirm}>Confirm</SButton>
  </div>
</SDialog>
```

:::

## Props

| Name | Description | Type | Default |
| --- | --- | --- | --- |
| `visible` | Show the dialog | `boolean` | `false` |
| `title` | Dialog title | `string` | - |
| `width` | Dialog width | `string \\| number` | - |
| `fullscreen` | Full screen | `boolean` | `false` |
| `showMask` | Show the mask | `boolean` | `true` |
| `maskClose` | Click mask to close | `boolean` | `true` |
| `appendToBody` | Teleport to body | `boolean` | `false` |
| `showHeader` | Show the header | `boolean` | `true` |
| `showCloseIcon` | Show the close icon | `boolean` | `true` |

## Events

| Name | Description | Vue3 | Vue2 | React |
|------|-------------|------|------|-------|
| close | Close event | `@close` | `@close` | `onClose` |
| confirm | Confirm event | `@confirm` | `@confirm` | `onConfirm` |

## API

<!-- api:start -->

### Vue 3

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `visible` | `boolean` | `false` | yes |
| `title` | `string` | - |  |
| `width` | `string \\| number` | - |  |
| `fullscreen` | `boolean` | `false` |  |
| `showMask` | `boolean` | `true` |  |
| `maskClose` | `boolean` | `true` |  |
| `appendToBody` | `boolean` | `false` |  |
| `showHeader` | `boolean` | `true` |  |
| `showCloseIcon` | `boolean` | `true` |  |

**Events**

| Name | Payload |
| --- | --- |
| `update:visible` | `value: boolean` |
| `close` | - |

### Vue 2

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `visible` | `Boolean` | `false` |  |
| `title` | `String` | `''` |  |
| `width` | `[String, Number]` | `undefined` |  |
| `fullscreen` | `Boolean` | `false` |  |
| `showMask` | `Boolean` | `true` |  |
| `maskClose` | `Boolean` | `true` |  |
| `appendToBody` | `Boolean` | `false` |  |
| `showHeader` | `Boolean` | `true` |  |
| `showCloseIcon` | `Boolean` | `true` |  |

**Events**

| Name | Payload |
| --- | --- |
| `update:visible` | `false` |
| `close` | - |

### React

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `visible` | `boolean` | `false` | yes |
| `title` | `string` | `''` |  |
| `width` | `string \| number` | - |  |
| `fullscreen` | `boolean` | `false` |  |
| `showMask` | `boolean` | `true` |  |
| `maskClose` | `boolean` | `true` |  |
| `appendToBody` | `boolean` | `false` |  |
| `showHeader` | `boolean` | `true` |  |
| `showCloseIcon` | `boolean` | `true` |  |
| `headerBefore` | `React.ReactNode` | - |  |
| `headerAfter` | `React.ReactNode` | - |  |
| `footer` | `React.ReactNode` | - |  |
| `children` | `React.ReactNode` | - |  |
| `onClose` | `() => void` | - |  |

**Events**

| Name | Payload |
| --- | --- |
| `onClose` | `() => void` |

<!-- api:end -->
