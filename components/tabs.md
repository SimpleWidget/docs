# Tabs

Tab navigation component.

## Basic Usage

::: details Vue3

```vue
<STabs v-model="activeTab">
  <STabsItem label="Tab 1" name="tab1">Content 1</STabsItem>
  <STabsItem label="Tab 2" name="tab2">Content 2</STabsItem>
</STabs>
```

:::

::: details Vue2

```vue
<STabs v-model="activeTab">
  <STabsItem label="Tab 1" name="tab1">Content 1</STabsItem>
  <STabsItem label="Tab 2" name="tab2">Content 2</STabsItem>
</STabs>
```

:::

::: details React

```tsx
<STabs activeTab={activeTab} onChange={setActiveTab}>
  <STabsItem label="Tab 1" name="tab1">Content 1</STabsItem>
  <STabsItem label="Tab 2" name="tab2">Content 2</STabsItem>
</STabs>
```

:::

## Props

| Name | Description | Type | Default |
|------|-------------|------|---------|
| modelValue / v-model / activeTab | Active tab name | `string` | - |
| type | Tab type | `'line' \| 'card'` | `'line'` |
| position | Tab position | `'top' \| 'bottom' \| 'left' \| 'right'` | `'top'` |

## TabsItem Props

| Name | Description | Type | Default |
|------|-------------|------|---------|
| label | Tab label | `string` | - |
| name | Tab identifier | `string` | - |
| disabled | Disabled state | `boolean` | `false` |

## Events

| Name | Description | Vue3 | Vue2 | React |
|------|-------------|------|------|-------|
| change | Tab change | `@change` | `@change` | `onChange` |

## API

<!-- api:start -->

### Vue 3

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `modelValue` | `string \\| number` | `0` |  |

**Events**

| Name | Payload |
| --- | --- |
| `update:modelValue` | `value: string \| number` |
| `change` | `value: string \| number` |

### Vue 2

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `modelValue` | `[String, Number]` | `0` |  |

**Events**

| Name | Payload |
| --- | --- |
| `update:modelValue` | `name` |
| `change` | `name` |

### React

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `value` | `string \| number` | - |  |
| `modelValue` | `string \| number` | - |  |
| `children` | `React.ReactNode` | - |  |
| `onChange` | `(name: string \| number) => void` | - |  |

**Events**

| Name | Payload |
| --- | --- |
| `onChange` | `(name: string \| number) => void` |

<!-- api:end -->
