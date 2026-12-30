# Dropdown Item

An item for [Dropdown](/components/dropdown).

## Basic Usage

::: details Vue3

```vue
<SDropdown>
  <span class="trigger">Actions</span>
  <SDropdownItem @click="onEdit">Edit</SDropdownItem>
  <SDropdownItem @click="onDelete">Delete</SDropdownItem>
</SDropdown>
```

:::

::: details Vue2

```vue
<SDropdown>
  <span class="trigger">Actions</span>
  <SDropdownItem @click="onEdit">Edit</SDropdownItem>
  <SDropdownItem @click="onDelete">Delete</SDropdownItem>
</SDropdown>
```

:::

::: details React

```tsx
<SDropdown>
  <span className="trigger">Actions</span>
  <SDropdownItem onClick={onEdit}>Edit</SDropdownItem>
  <SDropdownItem onClick={onDelete}>Delete</SDropdownItem>
</SDropdown>
```

:::

## Props

| Name | Description | Type | Default |
|------|-------------|------|---------|
| disabled | Disabled state | `boolean` | `false` |

## Events

| Name | Description | Vue3 | Vue2 | React |
|------|-------------|------|------|-------|
| click | Item clicked | `@click` | `@click` | `onClick` |

## API

<!-- api:start -->

### Vue 3

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `disabled` | `boolean` | `false` |  |

**Events**

| Name | Payload |
| --- | --- |
| `click` | - |

### Vue 2

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `disabled` | `Boolean` | `false` |  |

**Events**

| Name | Payload |
| --- | --- |
| `click` | - |

### React

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `disabled` | `boolean` | `false` |  |
| `onClick` | `() => void` | - |  |
| `children` | `React.ReactNode` | - |  |

**Events**

| Name | Payload |
| --- | --- |
| `onClick` | `() => void` |

<!-- api:end -->
