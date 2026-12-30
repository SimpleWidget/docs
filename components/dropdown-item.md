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
