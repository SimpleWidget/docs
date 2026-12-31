# CountDown

Countdown timer display.

## Basic Usage

::: details Vue3

```vue
<SCountDown :time="60000" @finish="handleEnd" />
```

:::

::: details Vue2

```vue
<SCountDown :time="60000" @finish="handleEnd" />
```

:::

::: details React

```tsx
<SCountDown time={60000} onFinish={handleEnd} />
```

:::

## Props

| Name | Description | Type | Default |
| --- | --- | --- | --- |
| `time` | Time in milliseconds | `number` | `0` |
| `format` | Format string | `string` | `'HH:mm:ss'` |
| `autoStart` | Auto start countdown | `boolean` | `true` |

## Events

| Name | Description | Vue3 | Vue2 | React |
|------|-------------|------|------|-------|
| end | Countdown end | `@end` | `@end` | `onEnd` |
| change | Time change | `@change` | `@change` | `onChange` |

## API

<!-- api:start -->

### Vue 3

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `time` | `number` | `0` |  |
| `format` | `string` | `'HH:mm:ss'` |  |
| `autoStart` | `boolean` | `true` |  |

**Events**

| Name | Payload |
| --- | --- |
| `finish` | - |
| `change` | `current: number` |

### Vue 2

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `time` | `Number` | `0` |  |
| `format` | `String` | `'HH:mm:ss'` |  |
| `autoStart` | `Boolean` | `true` |  |

**Events**

| Name | Payload |
| --- | --- |
| `change` | `this.currentTime` |
| `finish` | - |

### React

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `time` | `number` | - |  |
| `format` | `string` | - |  |
| `autoStart` | `boolean` | - |  |
| `onFinish` | `() => void` | - |  |
| `onChange` | `(current: number) => void` | - |  |
| `children` | `React.ReactNode` | - |  |

**Events**

| Name | Payload |
| --- | --- |
| `onFinish` | `() => void` |
| `onChange` | `(current: number) => void` |

<!-- api:end -->
