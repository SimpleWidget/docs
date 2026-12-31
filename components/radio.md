# Radio

Radio button component.

## Basic Usage

::: details Vue3

```vue
<SRadioGroup v-model="value">
  <SRadio label="Option A" value="a" />
  <SRadio label="Option B" value="b" />
</SRadioGroup>
```

:::

::: details Vue2

```vue
<SRadioGroup v-model="value">
  <SRadio label="Option A" value="a" />
  <SRadio label="Option B" value="b" />
</SRadioGroup>
```

:::

::: details React

```tsx
<SRadioGroup value={value} onChange={setValue}>
  <SRadio label="Option A" value="a" />
  <SRadio label="Option B" value="b" />
</SRadioGroup>
```

:::

## Props

| Name | Description | Type | Default |
| --- | --- | --- | --- |
| `modelValue` | Selected value | `string \\| number` | - |
| `label` | Radio label | `string \\| number` | - |
| `disabled` | Disabled state | `boolean` | `false` |
| `border` | Border style | `boolean` | - |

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
| `modelValue` | `string \\| number` | - |  |
| `label` | `string \\| number` | - |  |
| `disabled` | `boolean` | `false` |  |
| `border` | `boolean` | - |  |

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
| `label` | `[String, Number]` | `''` |  |
| `disabled` | `Boolean` | `false` |  |
| `border` | `Boolean` | `false` |  |

**Events**

| Name | Payload |
| --- | --- |
| `update:modelValue` | `this.label` |
| `change` | `this.label` |

### React

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `value` | `string \| number` | - |  |
| `label` | `string \| number` | - |  |
| `disabled` | `boolean` | `false` |  |
| `border` | `boolean` | `false` |  |
| `children` | `React.ReactNode` | - |  |
| `onChange` | `(value: string \| number) => void` | - |  |

**Events**

| Name | Payload |
| --- | --- |
| `onChange` | `(value: string \| number) => void` |

<!-- api:end -->
