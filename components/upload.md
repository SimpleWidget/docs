# Upload

File upload component.

## Basic Usage

::: details Vue3

```vue
<SUpload
  action="/api/upload"
  @success="handleSuccess"
  @error="handleError"
/>
```

:::

::: details Vue2

```vue
<SUpload
  action="/api/upload"
  @success="handleSuccess"
  @error="handleError"
/>
```

:::

::: details React

```tsx
<SUpload
  action="/api/upload"
  onSuccess={handleSuccess}
  onError={handleError}
/>
```

:::

## Props

| Name | Description | Type | Default |
|------|-------------|------|---------|
| action | Upload URL | `string` | - |
| method | Request method | `'post' \| 'put'` | `'post'` |
| multiple | Multiple files | `boolean` | `false` |
| disabled | Disabled state | `boolean` | `false` |

## Events

| Name | Description | Vue3 | Vue2 | React |
|------|-------------|------|------|-------|
| success | Upload success | `@success` | `@success` | `onSuccess` |
| error | Upload error | `@error` | `@error` | `onError` |
| progress | Upload progress | `@progress` | `@progress` | `onProgress` |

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
| `limit` | `this.fileList.length` |
| `change` | `files` |
| `remove` | `url` |

### React

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `accept` | `string` | `'*'` |  |
| `multiple` | `boolean` | `false` |  |
| `limit` | `number` | `3` |  |
| `onChange` | `(files: FileList) => void` | - |  |
| `onExceed` | `(files: FileList, current: number) => void` | - |  |

**Events**

| Name | Payload |
| --- | --- |
| `onChange` | `(files: FileList) => void` |
| `onExceed` | `(files: FileList, current: number) => void` |

<!-- api:end -->
