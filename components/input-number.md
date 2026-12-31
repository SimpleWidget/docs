# InputNumber

Number input component.

## Basic Usage

::: details Vue3

```vue
<SInputNumber v-model="num" :min="0" :max="100" />
```

:::

::: details Vue2

```vue
<SInputNumber v-model="num" :min="0" :max="100" />
```

:::

::: details React

```tsx
<SInputNumber value={num} onChange={setNum} min={0} max={100} />
```

:::

## Props

| Name | Description | Type | Default |
| --- | --- | --- | --- |
| `modelValue` | Current value | `number` | `0` |
| `min` | Minimum value | `number` | `-Infinity` |
| `max` | Maximum value | `number` | `Infinity` |
| `step` | Step value | `number` | `1` |
| `disabled` | Disabled state | `boolean` | `false` |
| `size` | Input size | `'large' \\| 'middle' \\| 'small' \\| 'mini'` | `'middle'` |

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
| `modelValue` | `number` | `0` |  |
| `min` | `number` | `-Infinity` |  |
| `max` | `number` | `Infinity` |  |
| `step` | `number` | `1` |  |
| `disabled` | `boolean` | `false` |  |
| `size` | `'large' \\| 'middle' \\| 'small' \\| 'mini'` | `'middle'` |  |

**Events**

| Name | Payload |
| --- | --- |
| `update:modelValue` | `value: number` |
| `change` | `value: number` |

### Vue 2

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `value` | `Number` | `0` |  |
| `min` | `Number` | `-Infinity` |  |
| `max` | `Number` | `Infinity` |  |
| `step` | `Number` | `1` |  |
| `disabled` | `Boolean` | `false` |  |
| `size` | `String` | `'middle'` |  |

**Events**

| Name | Payload |
| --- | --- |
| `change` | `newVal` |

### React

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `value` | `number` | `0` |  |
| `onChange` | `(value: number) => void` | - |  |
| `min` | `number` | `-Infinity` |  |
| `max` | `number` | `Infinity` |  |
| `step` | `number` | `1` |  |
| `disabled` | `boolean` | `false` |  |
| `size` | `'large' \| 'middle' \| 'small' \| 'mini'` | `'middle'` |  |

**Events**

| Name | Payload |
| --- | --- |
| `onChange` | `(value: number) => void` |

<!-- api:end -->
