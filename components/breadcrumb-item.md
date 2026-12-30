# Breadcrumb Item

An entry for [Breadcrumb](/components/breadcrumb).

## Basic Usage

::: details Vue3

```vue
<SBreadcrumb>
  <SBreadcrumbItem to="/">Home</SBreadcrumbItem>
  <SBreadcrumbItem to="/docs">Docs</SBreadcrumbItem>
  <SBreadcrumbItem>Current</SBreadcrumbItem>
</SBreadcrumb>
```

:::

::: details Vue2

```vue
<SBreadcrumb>
  <SBreadcrumbItem to="/">Home</SBreadcrumbItem>
  <SBreadcrumbItem to="/docs">Docs</SBreadcrumbItem>
  <SBreadcrumbItem>Current</SBreadcrumbItem>
</SBreadcrumb>
```

:::

::: details React

```tsx
<SBreadcrumb>
  <SBreadcrumbItem to="/">Home</SBreadcrumbItem>
  <SBreadcrumbItem to="/docs">Docs</SBreadcrumbItem>
  <SBreadcrumbItem>Current</SBreadcrumbItem>
</SBreadcrumb>
```

:::

## Props

| Name | Description | Type | Default |
|------|-------------|------|---------|
| to | Target route; the last item is treated as the current page | `string` | - |
