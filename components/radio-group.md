# Radio Group

Group of radio buttons.

## Basic Usage

::: details Vue3

```vue
<SRadioGroup v-model="value">
  <SRadio label="A" />
  <SRadio label="B" />
  <SRadio label="C" />
</SRadioGroup>
```

:::

::: details Vue2

```vue
<SRadioGroup v-model="value">
  <SRadio label="A" />
  <SRadio label="B" />
  <SRadio label="C" />
</SRadioGroup>
```

:::

::: details React

```tsx
<SRadioGroup value={value} onChange={setValue}>
  <SRadio label="A" />
  <SRadio label="B" />
  <SRadio label="C" />
</SRadioGroup>
```

:::

## Props

| Name | Description | Type | Default |
| --- | --- | --- | --- |
| `modelValue` | Selected value | `string \\| number` | `''` |
| `disabled` | Disabled state | `boolean` | `false` |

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
