# Breadcrumb

Display navigation path.

## Basic Usage

::: details Vue3

```vue
<SBreadcrumb>
  <SBreadcrumbItem to="/">Home</SBreadcrumbItem>
  <SBreadcrumbItem to="/components">Components</SBreadcrumbItem>
  <SBreadcrumbItem>Breadcrumb</SBreadcrumbItem>
</SBreadcrumb>
```

:::

::: details Vue2

```vue
<SBreadcrumb>
  <SBreadcrumbItem to="/">Home</SBreadcrumbItem>
  <SBreadcrumbItem to="/components">Components</SBreadcrumbItem>
  <SBreadcrumbItem>Breadcrumb</SBreadcrumbItem>
</SBreadcrumb>
```

:::

::: details React

```tsx
<SBreadcrumb>
  <SBreadcrumbItem to="/">Home</SBreadcrumbItem>
  <SBreadcrumbItem to="/components">Components</SBreadcrumbItem>
  <SBreadcrumbItem>Breadcrumb</SBreadcrumbItem>
</SBreadcrumb>
```

:::

## Props

| Name | Description | Type | Default |
|------|-------------|------|---------|
| separator | Separator character | `string` | `'/'` |

### BreadcrumbItem Props

| Name | Description | Type | Default |
|------|-------------|------|---------|
| to | Link target | `string` | - |

## API

<!-- api:start -->

### Vue 3

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `separator` | `string` | `'/'` |  |

### Vue 2

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `separator` | `String` | `'/'` |  |

### React

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `separator` | `string` | `'/'` |  |
| `children` | `React.ReactNode` | - |  |

<!-- api:end -->
