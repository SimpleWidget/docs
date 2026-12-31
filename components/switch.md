# Switch

Toggle switch component.

## Basic Usage

::: details Vue3

```vue
<SSwitch v-model="checked" />
```

:::

::: details Vue2

```vue
<SSwitch v-model="checked" />
```

:::

::: details React

```tsx
<SSwitch checked={checked} onChange={setChecked} />
```

:::

## With Text

::: details Vue3

```vue
<SSwitch v-model="checked" activeColor="#67c23a" inactiveColor="#dcdfe6" />
```

:::

::: details Vue2

```vue
<SSwitch v-model="checked" activeColor="#67c23a" inactiveColor="#dcdfe6" />
```

:::

::: details React

```tsx
<SSwitch checked={checked} onChange={setChecked} activeColor="#67c23a" inactiveColor="#dcdfe6" />
```

:::

## Props

| Name | Description | Type | Default |
| --- | --- | --- | --- |
| `modelValue` | Checked state | `boolean` | `false` |
| `disabled` | Disabled state | `boolean` | `false` |
| `activeColor` | Color when checked | `string` | - |
| `inactiveColor` | Color when unchecked | `string` | - |

## Events

| Name | Description | Vue3 | Vue2 | React |
|------|-------------|------|------|-------|
| change | Switch change | `@change` | `@change` | `onChange` |

## API

<!-- api:start -->

### Vue 3

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `modelValue` | `boolean` | `false` |  |
| `disabled` | `boolean` | `false` |  |
| `activeColor` | `string` | - |  |
| `inactiveColor` | `string` | - |  |

**Events**

| Name | Payload |
| --- | --- |
| `update:modelValue` | `value: boolean` |
| `change` | `value: boolean` |

### Vue 2

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `modelValue` | `Boolean` | `false` |  |
| `disabled` | `Boolean` | `false` |  |
| `activeColor` | `String` | `undefined` |  |
| `inactiveColor` | `String` | `undefined` |  |

**Events**

| Name | Payload |
| --- | --- |
| `update:modelValue` | `val` |
| `change` | `val` |

### React

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `checked` | `boolean` | `false` |  |
| `disabled` | `boolean` | `false` |  |
| `activeColor` | `string` | - |  |
| `inactiveColor` | `string` | - |  |
| `onChange` | `(value: boolean) => void` | - |  |

**Events**

| Name | Payload |
| --- | --- |
| `onChange` | `(value: boolean) => void` |

<!-- api:end -->
