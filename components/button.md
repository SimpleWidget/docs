# Button

Buttons are used to trigger actions.

## Basic Usage

::: details Vue3

```vue
<SButton type="primary">Primary</SButton>
<SButton type="success">Success</SButton>
<SButton type="danger">Danger</SButton>
```

:::

::: details Vue2

```vue
<SButton type="primary">Primary</SButton>
<SButton type="success">Success</SButton>
<SButton type="danger">Danger</SButton>
```

:::

::: details React

```tsx
<SButton type="primary">Primary</SButton>
<SButton type="success">Success</SButton>
<SButton type="danger">Danger</SButton>
```

:::

## Sizes

::: details Vue3

```vue
<SButton size="large">Large</SButton>
<SButton size="middle">Middle</SButton>
<SButton size="small">Small</SButton>
```

:::

::: details Vue2

```vue
<SButton size="large">Large</SButton>
<SButton size="middle">Middle</SButton>
<SButton size="small">Small</SButton>
```

:::

::: details React

```tsx
<SButton size="large">Large</SButton>
<SButton size="middle">Middle</SButton>
<SButton size="small">Small</SButton>
```

:::

## Disabled

::: details Vue3

```vue
<SButton disabled>Disabled</SButton>
```

:::

::: details Vue2

```vue
<SButton disabled>Disabled</SButton>
```

:::

::: details React

```tsx
<SButton disabled>Disabled</SButton>
```

:::

## Props

| Name | Description | Type | Default |
| --- | --- | --- | --- |
| `type` | Button type | `'primary' \\| 'success' \\| 'warning' \\| 'danger' \\| 'info' \\| 'text'` | - |
| `size` | Button size | `'middle' \\| 'large' \\| 'small' \\| 'mini'` | - |
| `nativeType` | Native button type | `'button' \\| 'submit' \\| 'reset'` | `'button'` |
| `loading` | Loading state | `boolean` | - |
| `disabled` | Disabled state | `boolean` | - |

## Events

| Name | Description | Vue3 | Vue2 | React |
|------|-------------|------|------|-------|
| click | Click event | `@click` | `@click` | `onClick` prop |

## API

<!-- api:start -->

### Vue 3

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `type` | `'primary' \\| 'success' \\| 'warning' \\| 'danger' \\| 'info' \\| 'text'` | - |  |
| `size` | `'middle' \\| 'large' \\| 'small' \\| 'mini'` | - |  |
| `nativeType` | `'button' \\| 'submit' \\| 'reset'` | `'button'` |  |
| `loading` | `boolean` | - |  |
| `disabled` | `boolean` | - |  |

**Events**

| Name | Payload |
| --- | --- |
| `click` | `event: MouseEvent` |

### Vue 2

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `type` | `String` | `'default'` |  |
| `size` | `String` | `'middle'` |  |
| `nativeType` | `String` | `'button'` |  |
| `loading` | `Boolean` | `false` |  |
| `disabled` | `Boolean` | `false` |  |

**Events**

| Name | Payload |
| --- | --- |
| `click` | `$event` |

### React

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `type` | `'primary' \| 'success' \| 'warning' \| 'danger' \| 'info' \| 'text' \| 'default'` | `'default'` |  |
| `size` | `'medium' \| 'large' \| 'small' \| 'mini' \| 'middle'` | `'middle'` |  |
| `disabled` | `boolean` | `false` |  |
| `loading` | `boolean` | `false` |  |
| `nativeType` | `'button' \| 'submit' \| 'reset'` | `'button'` |  |
| `children` | `React.ReactNode` | - |  |
| `onClick` | `(e: React.MouseEvent) => void` | - |  |

**Events**

| Name | Payload |
| --- | --- |
| `onClick` | `(e: React.MouseEvent) => void` |

<!-- api:end -->
