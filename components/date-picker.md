# DatePicker

Date selection component.

## Basic Usage

::: details Vue3

```vue
<SDatePicker v-model="date" />
```

:::

::: details Vue2

```vue
<SDatePicker v-model="date" />
```

:::

::: details React

```tsx
<SDatePicker value={date} onChange={setDate} />
```

:::

## Props

| Name | Description | Type | Default |
|------|-------------|------|---------|
| modelValue / v-model / value | Selected date | `Date` | - |
| placeholder | Placeholder text | `string` | `'Select date'` |
| disabled | Disabled state | `boolean` | `false` |
| clearable | Show clear button | `boolean` | `true` |
| format | Date format | `string` | `'YYYY-MM-DD'` |

## Events

| Name | Description | Vue3 | Vue2 | React |
|------|-------------|------|------|-------|
| change | Date change | `@change` | `@change` | `onChange` |

## API

<!-- api:start -->

### Vue 3

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `modelValue` | `string` | - |  |
| `placeholder` | `string` | `'请选择日期'` |  |

**Events**

| Name | Payload |
| --- | --- |
| `update:modelValue` | `value: string` |

### Vue 2

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `value` | `String` | `''` |  |
| `placeholder` | `String` | `'请选择日期'` |  |

**Events**

| Name | Payload |
| --- | --- |
| `input` | `this.selectedDate` |
| `change` | `this.selectedDate` |

### React

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `value` | `string` | `''` |  |
| `onChange` | `(value: string) => void` | - |  |
| `placeholder` | `string` | `'请选择日期'` |  |

**Events**

| Name | Payload |
| --- | --- |
| `onChange` | `(value: string) => void` |

<!-- api:end -->
