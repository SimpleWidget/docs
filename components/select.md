# Select

Select component for choosing from options.

## Basic Usage

::: details Vue3

```vue
<SSelect v-model="value" placeholder="Please select">
  <SOption label="Option 1" value="1" />
  <SOption label="Option 2" value="2" />
</SSelect>
```

:::

::: details Vue2

```vue
<SSelect v-model="value" placeholder="Please select">
  <SOption label="Option 1" value="1" />
  <SOption label="Option 2" value="2" />
</SSelect>
```

:::

::: details React

```tsx
<SSelect value={value} onChange={setValue} placeholder="Please select">
  <SOption label="Option 1" value="1" />
  <SOption label="Option 2" value="2" />
</SSelect>
```

:::

## Disabled

::: details Vue3

```vue
<SSelect disabled v-model="value" placeholder="Disabled" />
```

:::

::: details Vue2

```vue
<SSelect disabled v-model="value" placeholder="Disabled" />
```

:::

::: details React

```tsx
<SSelect disabled value={value} onChange={setValue} placeholder="Disabled" />
```

:::

## Props

| Name | Description | Type | Default |
| --- | --- | --- | --- |
| `modelValue` | Selected value | `string \\| number` | `''` |
| `placeholder` | Placeholder text | `string` | `'请选择'` |
| `disabled` | Disabled state | `boolean` | `false` |
| `clearable` | Show clear button | `boolean` | `false` |
| `filterable` | Enable search | `boolean` | `false` |
| `size` | Select size | `'large' \\| 'middle' \\| 'small' \\| 'mini'` | `'middle'` |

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
| `placeholder` | `string` | `'请选择'` |  |
| `disabled` | `boolean` | `false` |  |
| `clearable` | `boolean` | `false` |  |
| `filterable` | `boolean` | `false` |  |
| `size` | `'large' \\| 'middle' \\| 'small' \\| 'mini'` | `'middle'` |  |

**Events**

| Name | Payload |
| --- | --- |
| `update:modelValue` | `value: string \| number` |
| `change` | `value: string \| number` |
| `focus` | - |
| `blur` | - |
| `clear` | - |
| `visibleChange` | `visible: boolean` |

### Vue 2

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `modelValue` | `[String, Number]` | `''` |  |
| `placeholder` | `String` | `'请选择'` |  |
| `disabled` | `Boolean` | `false` |  |
| `clearable` | `Boolean` | `false` |  |
| `filterable` | `Boolean` | `false` |  |
| `filterPlaceholder` | `String` | `'请输入关键字'` |  |
| `size` | `String` | `'middle'` |  |

**Events**

| Name | Payload |
| --- | --- |
| `update:modelValue` | `value` |
| `change` | `value` |
| `visibleChange` | `this.visible` |
| `focus` | - |
| `blur` | - |
| `clear` | - |

### React

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `value` | - | `''` |  |
| `placeholder` | - | `'请选择'` |  |
| `disabled` | - | `false` |  |
| `clearable` | - | `false` |  |
| `filterable` | - | `false` |  |
| `size` | - | `'middle'` |  |

<!-- api:end -->
