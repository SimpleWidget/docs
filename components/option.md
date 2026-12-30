# Option

An option for [Select](/components/select). Must be used as a direct child of `SSelect`.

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
<SSelect v-model="value">
  <SOption label="Disabled" value="1" disabled />
</SSelect>
```

:::

::: details Vue2

```vue
<SSelect v-model="value">
  <SOption label="Disabled" value="1" disabled />
</SSelect>
```

:::

::: details React

```tsx
<SSelect value={value} onChange={setValue}>
  <SOption label="Disabled" value="1" disabled />
</SSelect>
```

:::

## Props

| Name | Description | Type | Default |
|------|-------------|------|---------|
| value | Option value | `string \| number` | - |
| label | Display label; falls back to `value` | `string` | - |
| disabled | Disabled state; also inherits the Select's `disabled` | `boolean` | `false` |

## Events

Options emit selection through the parent Select rather than on their own — listen on `SSelect`'s `change` event.

| Name | Description | Vue3 | Vue2 | React |
|------|-------------|------|------|-------|
| change | Option selected | `@change` on `SSelect` | `@change` on `SSelect` | `onChange` on `SSelect` |

## API

<!-- api:start -->

### Vue 3

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `value` | `string \\| number` | - |  |
| `label` | `string` | - |  |
| `disabled` | `boolean` | `false` |  |

### Vue 2

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `value` | `[String, Number]` | `''` |  |
| `label` | `String` | `''` |  |
| `disabled` | `Boolean` | `false` |  |

### React

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `value` | `string \| number` | - | yes |
| `label` | `string` | - |  |
| `disabled` | `boolean` | `false` |  |
| `children` | `React.ReactNode` | - |  |

<!-- api:end -->
