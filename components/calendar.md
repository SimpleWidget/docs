# Calendar

Display calendar for date selection.

## Basic Usage

::: details Vue3

```vue
<SCalendar :value="date" @change="handleChange" />
```

:::

::: details Vue2

```vue
<SCalendar :value="date" @change="handleChange" />
```

:::

::: details React

```tsx
<SCalendar value={date} onChange={setDate} />
```

:::

## Props

| Name | Description | Type | Default |
| --- | --- | --- | --- |
| `value` | Selected date | `Date` | `() => new Date()` |

## Events

| Name | Description | Vue3 | Vue2 | React |
|------|-------------|------|------|-------|
| change | Date change | `@change` | `@change` | `onChange` |

## API

<!-- api:start -->

### Vue 3

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `value` | `Date` | `() => new Date()` |  |

**Events**

| Name | Payload |
| --- | --- |
| `change` | `date: Date` |

### Vue 2

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `value` | `Date` | `() => new Date()` |  |

**Events**

| Name | Payload |
| --- | --- |
| `change` | `this.currentDate` |

### React

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `value` | `Date` | `new Date()` |  |
| `onChange` | `(date: Date) => void` | - |  |

**Events**

| Name | Payload |
| --- | --- |
| `onChange` | `(date: Date) => void` |

<!-- api:end -->
