# Input

Text input component.

## Basic Usage

::: details Vue3

```vue
<SInput v-model="value" placeholder="Please input" />
```

:::

::: details Vue2

```vue
<SInput v-model="value" placeholder="Please input" />
```

:::

::: details React

```tsx
<SInput value={value} onChange={(e) => setValue(e.target.value)} placeholder="Please input" />
```

:::

## Disabled

::: details Vue3

```vue
<SInput disabled placeholder="Disabled" />
```

:::

::: details Vue2

```vue
<SInput disabled placeholder="Disabled" />
```

:::

::: details React

```tsx
<SInput disabled placeholder="Disabled" />
```

:::

## Props

| Name | Description | Type | Default |
|------|-------------|------|---------|
| modelValue / v-model | Input value | `string` | `''` |
| type | Input type | `'text' \| 'password' \| 'number'` | `'text'` |
| placeholder | Placeholder text | `string` | - |
| disabled | Disabled state | `boolean` | `false` |
| clearable | Show clear button | `boolean` | `false` |
| size | Input size | `'large' \| 'middle' \| 'small'` | `'middle'` |

## Events

| Name | Description | Vue3 | Vue2 | React |
|------|-------------|------|------|-------|
| input | Input event | `@input` | `@input` | `onChange` |
| focus | Focus event | `@focus` | `@focus` | `onFocus` |
| blur | Blur event | `@blur` | `@blur` | `onBlur` |

## API

<!-- api:start -->

### Vue 3

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `modelValue` | `string \\| number` | `''` |  |
| `type` | `'text' \\| 'password' \\| 'number'` | `'text'` |  |
| `size` | `'large' \\| 'middle' \\| 'small' \\| 'mini'` | `'middle'` |  |
| `disabled` | `boolean` | `false` |  |
| `readonly` | `boolean` | `false` |  |
| `autofocus` | `boolean` | `false` |  |
| `name` | `string` | `'sw-input'` |  |
| `placeholder` | `string` | `''` |  |
| `clear` | `boolean` | `false` |  |
| `showPassword` | `boolean` | `false` |  |
| `search` | `boolean` | `false` |  |
| `maxLength` | `number` | - |  |
| `max` | `number` | - |  |
| `min` | `number` | - |  |
| `icon` | `string` | - |  |
| `width` | `string \\| number` | `undefined` |  |
| `height` | `string \\| number` | `undefined` |  |
| `onInput` | `(val: string \\| number) => void` | - |  |
| `onChange` | `(val: string \\| number) => void` | - |  |
| `onFocus` | `(e: FocusEvent) => void` | - |  |
| `onBlur` | `(e: FocusEvent) => void` | - |  |
| `onEnter` | `(e: KeyboardEvent) => void` | - |  |
| `onSearch` | `(val: string \\| number) => void` | - |  |
| `onClear` | `() => void` | - |  |

**Events**

| Name | Payload |
| --- | --- |
| `update:modelValue` | `value: string \| number` |
| `input` | `value: string \| number` |
| `change` | `value: string \| number` |
| `focus` | `event: FocusEvent` |
| `blur` | `event: FocusEvent` |
| `enter` | `event: KeyboardEvent` |
| `search` | `value: string \| number` |
| `clear` | - |

### Vue 2

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `modelValue` | `[String, Number]` | `''` |  |
| `type` | `String` | `'text'` |  |
| `size` | `String` | `'middle'` |  |
| `disabled` | `Boolean` | `false` |  |
| `readonly` | `Boolean` | `false` |  |
| `autofocus` | `Boolean` | `false` |  |
| `name` | `String` | `'sw-input'` |  |
| `placeholder` | `String` | `''` |  |
| `clear` | `Boolean` | `false` |  |
| `showPassword` | `Boolean` | `false` |  |
| `search` | `Boolean` | `false` |  |
| `maxLength` | `Number` | `undefined` |  |
| `max` | `Number` | `undefined` |  |
| `min` | `Number` | `undefined` |  |
| `icon` | `String` | `undefined` |  |
| `width` | `[String, Number]` | `undefined` |  |
| `height` | `[String, Number]` | `undefined` |  |
| `onInput` | `Function as PropType<(val: string \\| number) => void>` | `undefined` |  |
| `onChange` | `Function as PropType<(val: string \\| number) => void>` | `undefined` |  |
| `onFocus` | `Function as PropType<(e: FocusEvent) => void>` | `undefined` |  |
| `onBlur` | `Function as PropType<(e: FocusEvent) => void>` | `undefined` |  |
| `onEnter` | `Function as PropType<(e: KeyboardEvent) => void>` | `undefined` |  |
| `onSearch` | `Function as PropType<(val: string \\| number) => void>` | `undefined` |  |
| `onClear` | `Function as PropType<() => void>` | `undefined` |  |

**Events**

| Name | Payload |
| --- | --- |
| `update:modelValue` | `target.value` |
| `input` | `target.value` |
| `change` | `target.value` |
| `focus` | `e` |
| `blur` | `e` |
| `enter` | `e` |
| `search` | `this.modelValue` |
| `clear` | - |

### React

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `value` | `string \| number` | `''` |  |
| `type` | `'text' \| 'password' \| 'number'` | `'text'` |  |
| `size` | `'large' \| 'middle' \| 'small' \| 'mini'` | `'middle'` |  |
| `disabled` | `boolean` | `false` |  |
| `readonly` | `boolean` | `false` |  |
| `autofocus` | `boolean` | `false` |  |
| `name` | `string` | `'sw-input'` |  |
| `placeholder` | `string` | `''` |  |
| `clear` | `boolean` | `false` |  |
| `showPassword` | `boolean` | `false` |  |
| `search` | `boolean` | `false` |  |
| `maxLength` | `number` | - |  |
| `max` | `number` | - |  |
| `min` | `number` | - |  |
| `icon` | `string` | - |  |
| `width` | `string \| number` | - |  |
| `height` | `string \| number` | - |  |
| `before` | `React.ReactNode` | - |  |
| `after` | `React.ReactNode` | - |  |
| `searchBtn` | `React.ReactNode` | - |  |
| `searchText` | `string` | `'搜索'` |  |
| `onInput` | `(value: string) => void` | - |  |
| `onChange` | `(value: string) => void` | - |  |
| `onFocus` | `(e: React.FocusEvent) => void` | - |  |
| `onBlur` | `(e: React.FocusEvent) => void` | - |  |
| `onEnter` | `(e: React.KeyboardEvent) => void` | - |  |
| `onSearch` | `(value: string \| number) => void` | - |  |
| `onClear` | `() => void` | - |  |

**Events**

| Name | Payload |
| --- | --- |
| `onInput` | `(value: string) => void` |
| `onChange` | `(value: string) => void` |
| `onFocus` | `(e: React.FocusEvent) => void` |
| `onBlur` | `(e: React.FocusEvent) => void` |
| `onEnter` | `(e: React.KeyboardEvent) => void` |
| `onSearch` | `(value: string \| number) => void` |
| `onClear` | `() => void` |

<!-- api:end -->
