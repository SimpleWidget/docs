# Menu

Navigation menu component.

## Basic Usage

::: details Vue3

```vue
<SMenu :defaultActive="active" @select="handleSelect">
  <SMenuItem index="1">Menu Item 1</SMenuItem>
  <SMenuItem index="2">Menu Item 2</SMenuItem>
</SMenu>
```

:::

::: details Vue2

```vue
<SMenu :defaultActive="active" @select="handleSelect">
  <SMenuItem index="1">Menu Item 1</SMenuItem>
  <SMenuItem index="2">Menu Item 2</SMenuItem>
</SMenu>
```

:::

::: details React

```tsx
<SMenu defaultActive={active} onSelect={handleSelect}>
  <SMenuItem index="1">Menu Item 1</SMenuItem>
  <SMenuItem index="2">Menu Item 2</SMenuItem>
</SMenu>
```

:::

## Props

| Name | Description | Type | Default |
|------|-------------|------|---------|
| defaultActive | Default active index | `string` | - |
| mode | Menu mode | `'horizontal' \| 'vertical'` | `'vertical'` |

## Events

| Name | Description | Vue3 | Vue2 | React |
|------|-------------|------|------|-------|
| select | Item selection | `@select` | `@select` | `onSelect` |

## API

<!-- api:start -->

### Vue 3

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `mode` | `'horizontal' \\| 'vertical'` | `'vertical'` |  |
| `defaultActive` | `string` | `''` |  |

**Events**

| Name | Payload |
| --- | --- |
| `select` | `index: string` |

### Vue 2

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `mode` | `String` | `'vertical'` |  |
| `defaultActive` | `String` | `''` |  |

**Events**

| Name | Payload |
| --- | --- |
| `select` | `index` |

### React

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `mode` | `MenuMode` | `'vertical'` |  |
| `defaultActive` | `string` | `''` |  |
| `onSelect` | `(index: string) => void` | - |  |
| `children` | `React.ReactNode` | - |  |

**Events**

| Name | Payload |
| --- | --- |
| `onSelect` | `(index: string) => void` |

<!-- api:end -->
