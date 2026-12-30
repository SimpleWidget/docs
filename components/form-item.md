# Form Item

A label + control pair, used inside [Form](/components/form). Injects the form context to inherit `labelWidth` and `labelPosition`.

## Basic Usage

::: details Vue3

```vue
<SForm :model="model">
  <SFormItem label="Name" prop="name">
    <SInput v-model="model.name" />
  </SFormItem>
</SForm>
```

:::

::: details Vue2

```vue
<SForm :model="model">
  <SFormItem label="Name" prop="name">
    <SInput v-model="model.name" />
  </SFormItem>
</SForm>
```

:::

::: details React

```tsx
<SForm model={model}>
  <SFormItem label="Name" prop="name">
    <SInput value={model.name} onChange={(v) => setModel({ ...model, name: v })} />
  </SFormItem>
</SForm>
```

:::

## Props

| Name | Description | Type | Default |
|------|-------------|------|---------|
| label | Label text | `string` | - |
| prop | Field key in the form model | `string` | - |

## Inherited

| From Form | Description | Type | Default |
|-----------|-------------|------|---------|
| labelWidth | Label width; `number` is treated as pixels | `string \| number` | `'80px'` |
| labelPosition | Label alignment | `'left' \| 'top'` | `'left'` |

## API

<!-- api:start -->

### Vue 3

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `label` | `string` | - |  |
| `prop` | `string` | - |  |

### Vue 2

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `label` | `String` | `''` |  |
| `prop` | `String` | `''` |  |

### React

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `label` | `string` | `''` |  |
| `prop` | `string` | - |  |
| `children` | `React.ReactNode` | - |  |

<!-- api:end -->
