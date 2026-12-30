# Radio Group

Group of radio buttons.

## Basic Usage

::: details Vue3

```vue
<SRadioGroup v-model="value" :options="['A', 'B', 'C']" />
```

:::

::: details Vue2

```vue
<SRadioGroup v-model="value" :options="['A', 'B', 'C']" />
```

:::

::: details React

```tsx
<SRadioGroup value={value} onChange={setValue} options={['A', 'B', 'C']} />
```

:::

## Props

| Name | Description | Type | Default |
|------|-------------|------|---------|
| modelValue / v-model / value | Selected value | `string \| number` | - |
| options | Options array | `string[] \| number[]` | `[]` |
| disabled | Disabled state | `boolean` | `false` |
| size | Group size | `'large' \| 'middle' \| 'small'` | `'middle'` |

## Events

| Name | Description | Vue3 | Vue2 | React |
|------|-------------|------|------|-------|
| change | Selection change | `@change` | `@change` | `onChange` |

## API

<!-- api:start -->

### Vue 3

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `modelValue` | `string \\| number` | `''` |  |
| `disabled` | `boolean` | `false` |  |

**Events**

| Name | Payload |
| --- | --- |
| `update:modelValue` | `value: string \| number` |
| `change` | `value: string \| number` |

### Vue 2

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `modelValue` | `[String, Number]` | `''` |  |
| `disabled` | `Boolean` | `false` |  |

**Events**

| Name | Payload |
| --- | --- |
| `update:modelValue` | `val` |
| `change` | `val` |

### React

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `value` | `string \| number` | - |  |
| `modelValue` | `string \| number` | - |  |
| `disabled` | `boolean` | `false` |  |
| `onChange` | `(value: string \| number) => void` | - |  |
| `children` | `React.ReactNode` | - |  |

**Events**

| Name | Payload |
| --- | --- |
| `onChange` | `(value: string \| number) => void` |

<!-- api:end -->
