# Box

Layout container component.

## Basic Usage

::: details Vue3

```vue
<SBox padding="20px">
  <div>Content</div>
</SBox>
```

:::

::: details Vue2

```vue
<SBox padding="20px">
  <div>Content</div>
</SBox>
```

:::

::: details React

```tsx
<SBox padding="20px">
  <div>Content</div>
</SBox>
```

:::

## Props

| Name | Description | Type | Default |
| --- | --- | --- | --- |
| `padding` | Inner padding | `string \\| number` | `0` |
| `margin` | Outer margin | `string \\| number` | `0` |
| `border` | Border style | `boolean` | `false` |
| `radius` | Rounded corners | `boolean` | `false` |

## API

<!-- api:start -->

### Vue 3

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `padding` | `string \\| number` | `0` |  |
| `margin` | `string \\| number` | `0` |  |
| `border` | `boolean` | `false` |  |
| `radius` | `boolean` | `false` |  |

### Vue 2

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `padding` | `[String, Number]` | `0` |  |
| `margin` | `[String, Number]` | `0` |  |
| `border` | `Boolean` | `false` |  |
| `radius` | `Boolean` | `false` |  |

### React

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `padding` | `string \| number` | `0` |  |
| `margin` | `string \| number` | `0` |  |
| `border` | `boolean` | `false` |  |
| `radius` | `boolean` | `false` |  |
| `children` | `React.ReactNode` | - |  |

<!-- api:end -->
