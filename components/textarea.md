# Textarea

Multi-line text input.

## Basic Usage

::: details Vue3

```vue
<STextarea v-model="value" placeholder="Please input" />
```

:::

::: details Vue2

```vue
<STextarea v-model="value" placeholder="Please input" />
```

:::

::: details React

```tsx
<STextarea value={value} onChange={setValue} placeholder="Please input" />
```

:::

## Props

| Name | Description | Type | Default |
| --- | --- | --- | --- |
| `modelValue` | Current value | `string` | `''` |
| `placeholder` | Placeholder text | `string` | `''` |
| `disabled` | Disabled state | `boolean` | `false` |
| `rows` | Number of rows | `number` | `3` |
| `maxlength` | Maximum length | `number` | - |
| `showCount` | Show the character count | `boolean` | `false` |

## Events

| Name | Description | Vue3 | Vue2 | React |
|------|-------------|------|------|-------|
| change | Value change | `@change` | `@change` | `onChange` |

## API

<!-- api:start -->

### Vue 3

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `modelValue` | `string` | `''` |  |
| `placeholder` | `string` | `''` |  |
| `disabled` | `boolean` | `false` |  |
| `rows` | `number` | `3` |  |
| `maxlength` | `number` | - |  |
| `showCount` | `boolean` | `false` |  |

**Events**

| Name | Payload |
| --- | --- |
| `update:modelValue` | `value: string` |
| `focus` | `event: FocusEvent` |
| `blur` | `event: FocusEvent` |

### Vue 2

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `modelValue` | `String` | `''` |  |
| `placeholder` | `String` | `''` |  |
| `disabled` | `Boolean` | `false` |  |
| `rows` | `Number` | `3` |  |
| `maxlength` | `Number` | `undefined` |  |
| `showCount` | `Boolean` | `false` |  |

**Events**

| Name | Payload |
| --- | --- |
| `update:modelValue` | `target.value` |
| `focus` | `e` |
| `blur` | `e` |

### React

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `value` | `string` | `''` |  |
| `placeholder` | `string` | `''` |  |
| `disabled` | `boolean` | `false` |  |
| `rows` | `number` | `3` |  |
| `maxLength` | `number` | - |  |
| `maxlength` | `number` | - |  |
| `showCount` | `boolean` | `false` |  |
| `onChange` | `(value: string) => void` | - |  |
| `onFocus` | `(e: React.FocusEvent) => void` | - |  |
| `onBlur` | `(e: React.FocusEvent) => void` | - |  |

**Events**

| Name | Payload |
| --- | --- |
| `onChange` | `(value: string) => void` |
| `onFocus` | `(e: React.FocusEvent) => void` |
| `onBlur` | `(e: React.FocusEvent) => void` |

<!-- api:end -->
