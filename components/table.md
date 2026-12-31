# Table

Data table component.

## Basic Usage

::: details Vue3

```vue
<STable
  :data="tableData"
  :columns="columns"
  @select="handleSelect"
  @rowClick="handleRowClick"
/>
```

:::

::: details Vue2

```vue
<STable
  :data="tableData"
  :columns="columns"
  @select="handleSelect"
  @rowClick="handleRowClick"
/>
```

:::

::: details React

```tsx
<STable
  data={tableData}
  columns={columns}
  onSelect={handleSelect}
  onRowClick={handleRowClick}
/>
```

:::

## With Selection

::: details Vue3

```vue
<STable :data="tableData" :columns="columns" select />
```

:::

::: details Vue2

```vue
<STable :data="tableData" :columns="columns" select />
```

:::

::: details React

```tsx
<STable data={tableData} columns={columns} select />
```

:::

## Props

| Name | Description | Type | Default |
| --- | --- | --- | --- |
| `data` | Table data array | `Record<string, any>[]` | `() => []` |
| `columns` | Column definitions | `TableColumn[]` | `() => []` |
| `align` | Table alignment | `'left' \\| 'center' \\| 'right'` | `'left'` |
| `border` | Show border | `boolean` | `false` |
| `stripe` | Show stripe | `boolean` | `false` |
| `hover` | Highlight rows on hover | `boolean` | `true` |
| `select` | Enable selection | `boolean` | `false` |
| `num` | Show row number | `boolean` | `false` |
| `height` | Table height | `string \\| number` | - |
| `maxHeight` | Maximum table height | `string \\| number` | - |

## Column Props

| Name | Description | Type | Default |
|------|-------------|------|---------|
| prop | Data property | `string` | - |
| label | Column label | `string` | - |
| width | Column width | `string` | - |

## Events

| Name | Description | Vue3 | Vue2 | React |
|------|-------------|------|------|-------|
| select | Row selection | `@select` | `@select` | `onSelect` |
| rowClick | Row click | `@rowClick` | `@rowClick` | `onRowClick` |

## API

<!-- api:start -->

### Vue 3

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `data` | `Record<string, any>[]` | `() => []` |  |
| `columns` | `TableColumn[]` | `() => []` |  |
| `align` | `'left' \\| 'center' \\| 'right'` | `'left'` |  |
| `border` | `boolean` | `false` |  |
| `stripe` | `boolean` | `false` |  |
| `hover` | `boolean` | `true` |  |
| `select` | `boolean` | `false` |  |
| `num` | `boolean` | `false` |  |
| `height` | `string \\| number` | - |  |
| `maxHeight` | `string \\| number` | - |  |

**Events**

| Name | Payload |
| --- | --- |
| `select` | `rows: Record<string, any>[]` |
| `rowClick` | `row: Record<string, any>, index: number` |

### Vue 2

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `data` | `Array` | `() => []` |  |
| `columns` | `Array` | `() => []` |  |
| `align` | `String` | `'left'` |  |
| `border` | `Boolean` | `false` |  |
| `stripe` | `Boolean` | `false` |  |
| `hover` | `Boolean` | `true` |  |
| `select` | `Boolean` | `false` |  |
| `num` | `Boolean` | `false` |  |
| `height` | `[String, Number]` | `undefined` |  |
| `maxHeight` | `[String, Number]` | `undefined` |  |

**Events**

| Name | Payload |
| --- | --- |
| `select` | `selected` |
| `rowClick` | `row, index` |

### React

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `data` | `TableRow[]` | `[]` |  |
| `columns` | `TableColumn[]` | `[]` |  |
| `align` | `'left' \| 'center' \| 'right'` | - |  |
| `border` | `boolean` | `false` |  |
| `stripe` | `boolean` | `false` |  |
| `hover` | `boolean` | `true` |  |
| `select` | `boolean` | `false` |  |
| `num` | `boolean` | `false` |  |
| `height` | `string \| number` | - |  |
| `maxHeight` | `string \| number` | - |  |
| `tfoot` | `React.ReactNode` | - |  |
| `empty` | `React.ReactNode` | - |  |
| `onSelect` | `(rows: TableRow[]) => void` | - |  |
| `onRowClick` | `(row: TableRow, index: number) => void` | - |  |

**Events**

| Name | Payload |
| --- | --- |
| `onSelect` | `(rows: TableRow[]) => void` |
| `onRowClick` | `(row: TableRow, index: number) => void` |

<!-- api:end -->
