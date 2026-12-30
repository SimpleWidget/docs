# InfiniteScrolling

Infinite scroll component.

## Basic Usage

::: details Vue3

```vue
<SInfiniteScrolling @load="loadMore">
  <div v-for="item in list">{{ item }}</div>
</SInfiniteScrolling>
```

:::

::: details Vue2

```vue
<SInfiniteScrolling @load="loadMore">
  <div v-for="item in list">{{ item }}</div>
</SInfiniteScrolling>
```

:::

::: details React

```tsx
<SInfiniteScrolling onLoad={loadMore}>
  {list.map(item => <div key={item}>{item}</div>)}
</SInfiniteScrolling>
```

:::

## Props

| Name | Description | Type | Default |
|------|-------------|------|---------|
| distance | Load distance (px) | `number` | `100` |
| disabled | Disabled state | `boolean` | `false` |

## Events

| Name | Description | Vue3 | Vue2 | React |
|------|-------------|------|------|-------|
| load | Load more | `@load` | `@load` | `onLoad` |

## API

<!-- api:start -->

### Vue 3

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `distance` | `number` | `100` |  |

**Events**

| Name | Payload |
| --- | --- |
| `loadMore` | - |

### Vue 2

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `distance` | `Number` | `100` |  |

**Events**

| Name | Payload |
| --- | --- |
| `loadMore` | - |

### React

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `distance` | `number` | `100` |  |
| `onLoadMore` | `() => void` | - |  |
| `loading` | `React.ReactNode` | - |  |
| `children` | `React.ReactNode` | - |  |

**Events**

| Name | Payload |
| --- | --- |
| `onLoadMore` | `() => void` |

<!-- api:end -->
