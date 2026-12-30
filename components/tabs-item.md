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

## API

<!-- api:start -->

### Vue 3

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `label` | `string` | - | yes |
| `name` | `string \\| number` | `0` |  |

### Vue 2

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `label` | `String` | - | yes |
| `name` | `[String, Number]` | `0` |  |

### React

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `label` | `string` | - | yes |
| `name` | `string \| number` | `0` |  |
| `children` | `React.ReactNode` | - |  |
| `render` | `'nav' \| 'panel' \| 'both'` | `'both'` |  |

<!-- api:end -->
