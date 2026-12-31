# Upload

File upload component.

## Basic Usage

::: details Vue3

```vue
<SUpload
  :limit="3"
  multiple
  @change="handleChange"
  @exceed="handleExceed"
  @remove="handleRemove"
/>
```

:::

::: details Vue2

```vue
<SUpload
  :limit="3"
  multiple
  @change="handleChange"
  @exceed="handleExceed"
  @remove="handleRemove"
/>
```

:::

::: details React

```tsx
<SUpload
  limit={3}
  multiple
  onChange={handleChange}
  onExceed={handleExceed}
  onRemove={handleRemove}
/>
```

:::

The component only picks the files and shows a preview for each of them.
Sending them to a server is left to the application, which receives the
files through the `change` event.

## Props

| Name | Description | Type | Default |
| --- | --- | --- | --- |
| `accept` | Accepted file types | `string` | `'*'` |
| `multiple` | Multiple files | `boolean` | `false` |
| `limit` | Maximum number of files | `number` | `3` |

## Events

| Name | Description | Vue3 | Vue2 | React |
|------|-------------|------|------|-------|
| change | The accepted files | `@change` | `@change` | `onChange` |
| exceed | The rejected files and the limit | `@exceed` | `@exceed` | `onExceed` |
| remove | The url of the removed file and its index | `@remove` | `@remove` | `onRemove` |

## API

<!-- api:start -->

### Vue 3

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `accept` | `string` | `'*'` |  |
| `multiple` | `boolean` | `false` |  |
| `limit` | `number` | `3` |  |

**Events**

| Name | Payload |
| --- | --- |
| `change` | `files: File[]` |
| `remove` | `file: UploadFile, index: number` |
| `exceed` | `files: File[], limit: number` |

### Vue 2

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `accept` | `String` | `'*'` |  |
| `multiple` | `Boolean` | `false` |  |
| `limit` | `Number` | `3` |  |

**Events**

| Name | Payload |
| --- | --- |
| `exceed` | `all.slice(accepted.length` |
| `change` | `accepted` |
| `remove` | `url, index` |

### React

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `accept` | `string` | `'*'` |  |
| `multiple` | `boolean` | `false` |  |
| `limit` | `number` | `3` |  |
| `onChange` | `(files: File[]) => void` | - |  |
| `onExceed` | `(files: File[], limit: number) => void` | - |  |
| `onRemove` | `(target: string, index: number) => void` | - |  |

**Events**

| Name | Payload |
| --- | --- |
| `onChange` | `(files: File[]) => void` |
| `onExceed` | `(files: File[], limit: number) => void` |
| `onRemove` | `(target: string, index: number) => void` |

<!-- api:end -->
