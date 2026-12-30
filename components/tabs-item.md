# Tabs Item

A tab for [Tabs](/components/tabs). Must be used as a direct child of `STabs`.

## Basic Usage

::: details Vue3

```vue
<STabs v-model="active">
  <STabsItem label="First" name="1">Panel one</STabsItem>
  <STabsItem label="Second" name="2">Panel two</STabsItem>
</STabs>
```

:::

::: details Vue2

```vue
<STabs v-model="active">
  <STabsItem label="First" name="1">Panel one</STabsItem>
  <STabsItem label="Second" name="2">Panel two</STabsItem>
</STabs>
```

:::

::: details React

```tsx
<STabs value={active} onChange={setActive}>
  <STabsItem label="First" name="1">Panel one</STabsItem>
  <STabsItem label="Second" name="2">Panel two</STabsItem>
</STabs>
```

:::

## Props

| Name | Description | Type | Default |
|------|-------------|------|---------|
| label | Tab label shown in the navigation bar | `string` (required) | - |
| name | Tab identifier; matched against the parent's value | `string \| number` | `0` |
