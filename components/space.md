# Space

Spacing component between elements.

## Basic Usage

::: details Vue3

```vue
<SSpace>
  <SButton>Button 1</SButton>
  <SButton>Button 2</SButton>
</SSpace>
```

:::

::: details Vue2

```vue
<SSpace>
  <SButton>Button 1</SButton>
  <SButton>Button 2</SButton>
</SSpace>
```

:::

::: details React

```tsx
<SSpace>
  <SButton>Button 1</SButton>
  <SButton>Button 2</SButton>
</SSpace>
```

:::

## Props

| Name | Description | Type | Default |
|------|-------------|------|---------|
| size | Space size | `'large' \| 'middle' \| 'small'` | `'middle'` |
| direction | Spacing direction | `'horizontal' \| 'vertical'` | `'horizontal'` |

## API

<!-- api:start -->

### Vue 3

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `size` | `'small' \\| 'middle' \\| 'large'` | `'middle'` |  |
| `direction` | `'horizontal' \\| 'vertical'` | `'horizontal'` |  |

### Vue 2

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `size` | `String` | `'middle'` |  |
| `direction` | `String` | `'horizontal'` |  |

### React

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `size` | `'small' \| 'middle' \| 'large'` | `'middle'` |  |
| `direction` | `'horizontal' \| 'vertical'` | `'horizontal'` |  |
| `children` | `React.ReactNode` | - |  |

<!-- api:end -->
