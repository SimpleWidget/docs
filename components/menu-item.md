# Menu Item

An item for [Menu](/components/menu). Injects the menu context to render the active state and report selection.

## Basic Usage

::: details Vue3

```vue
<SMenu default-active="1" @select="onSelect">
  <SMenuItem index="1">First</SMenuItem>
  <SMenuItem index="2">Second</SMenuItem>
</SMenu>
```

:::

::: details Vue2

```vue
<SMenu default-active="1" @select="onSelect">
  <SMenuItem index="1">First</SMenuItem>
  <SMenuItem index="2">Second</SMenuItem>
</SMenu>
```

:::

::: details React

```tsx
<SMenu defaultActive="1" onSelect={onSelect}>
  <SMenuItem index="1">First</SMenuItem>
  <SMenuItem index="2">Second</SMenuItem>
</SMenu>
```

:::

## Props

| Name | Description | Type | Default |
|------|-------------|------|---------|
| index | Unique identifier; the value reported to `select` | `string` | `''` |
| disabled | Disabled state | `boolean` | `false` |

## Events

Selection is reported by the parent Menu.

| Name | Description | Vue3 | Vue2 | React |
|------|-------------|------|------|-------|
| select | Item selected | `@select` on `SMenu` | `@select` on `SMenu` | `onSelect` on `SMenu` |

## API

<!-- api:start -->

### Vue 3

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `index` | `string` | `''` |  |
| `disabled` | `boolean` | `false` |  |

### Vue 2

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `index` | `String` | `''` |  |
| `disabled` | `Boolean` | `false` |  |

### React

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `index` | `string` | `''` |  |
| `disabled` | `boolean` | `false` |  |
| `children` | `React.ReactNode` | - |  |

<!-- api:end -->
