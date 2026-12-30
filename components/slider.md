# Slider

Slider input component.

## Basic Usage

::: details Vue3

```vue
<SSlider v-model="value" :min="0" :max="100" />
```

:::

::: details Vue2

```vue
<SSlider v-model="value" :min="0" :max="100" />
```

:::

::: details React

```tsx
<SSlider value={value} onChange={setValue} min={0} max={100} />
```

:::

## Props

| Name | Description | Type | Default |
|------|-------------|------|---------|
| modelValue / v-model / value | Current value | `number` | `0` |
| min | Minimum value | `number` | `0` |
| max | Maximum value | `number` | `100` |
| step | Step value | `number` | `1` |
| disabled | Disabled state | `boolean` | `false` |
| range | Enable range | `boolean` | `false` |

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
| `min` | `number` | `0` |  |
| `max` | `number` | `100` |  |
| `step` | `number` | `1` |  |
| `disabled` | `boolean` | `false` |  |
| `showInput` | `boolean` | `false` |  |

**Events**

| Name | Payload |
| --- | --- |
| `update:modelValue` | `value: number` |
| `change` | `value: number` |

### Vue 2

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `modelValue` | `Number` | `0` |  |
| `min` | `Number` | `0` |  |
| `max` | `Number` | `100` |  |
| `step` | `Number` | `1` |  |
| `disabled` | `Boolean` | `false` |  |
| `showInput` | `Boolean` | `false` |  |

**Events**

| Name | Payload |
| --- | --- |
| `update:modelValue` | `normalized` |
| `change` | `normalized` |

### React

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `value` | `number` | `0` |  |
| `onChange` | `(value: number) => void` | - |  |
| `min` | `number` | `0` |  |
| `max` | `number` | `100` |  |
| `step` | `number` | `1` |  |
| `disabled` | `boolean` | `false` |  |
| `showInput` | `boolean` | `false` |  |

**Events**

| Name | Payload |
| --- | --- |
| `onChange` | `(value: number) => void` |

<!-- api:end -->
