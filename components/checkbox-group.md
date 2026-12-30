# Checkbox Group

Group of checkboxes.

## Basic Usage

::: details Vue3

```vue
<SCheckboxGroup v-model="values" :options="['A', 'B', 'C']" />
```

:::

::: details Vue2

```vue
<SCheckboxGroup v-model="values" :options="['A', 'B', 'C']" />
```

:::

::: details React

```tsx
<SCheckboxGroup value={values} onChange={setValues} options={['A', 'B', 'C']} />
```

:::

## Props

| Name | Description | Type | Default |
|------|-------------|------|---------|
| modelValue / v-model / value | Selected values | `string[]` | `[]` |
| options | Options array | `string[] \| object[]` | `[]` |
| disabled | Disabled state | `boolean` | `false` |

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
| `modelValue` | `CheckboxGroupValue[]` | `() => []` |  |
| `disabled` | `boolean` | `false` |  |

**Events**

| Name | Payload |
| --- | --- |
| `update:modelValue` | `value: CheckboxGroupValue[]` |
| `change` | `value: CheckboxGroupValue[]` |

### Vue 2

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `modelValue` | `Array as () => string[]` | `() => []` |  |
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
| `value` | `string[]` | - |  |
| `modelValue` | `string[]` | - |  |
| `disabled` | `boolean` | `false` |  |
| `onChange` | `(value: string[]) => void` | - |  |
| `children` | `React.ReactNode` | - |  |

**Events**

| Name | Payload |
| --- | --- |
| `onChange` | `(value: string[]) => void` |

<!-- api:end -->
