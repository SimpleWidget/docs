# Badge

Badge is used to display status or count.

## Basic Usage

::: details Vue3

```vue
<SBadge value="5">
  <div class="box">Content</div>
</SBadge>
<SBadge value="99" />
<SBadge value="100" :max="99" />
```

:::

::: details Vue2

```vue
<SBadge value="5">
  <div class="box">Content</div>
</SBadge>
<SBadge value="99" />
<SBadge :value="100" :max="99" />
```

:::

::: details React

```tsx
<SBadge value="5">
  <div className="box">Content</div>
</SBadge>
<SBadge value="99" />
<SBadge value={100} max={99} />
```

:::

## Props

| Name | Description | Type | Default |
| --- | --- | --- | --- |
| `value` | Badge value | `string \\| number` | `''` |
| `max` | Max value | `number` | `99` |
| `dot` | Dot mode | `boolean` | `false` |
| `show` | Show/hide | `boolean` | `true` |
| `type` | Badge type | `'primary' \\| 'success' \\| 'warning' \\| 'danger' \\| 'info' \\| 'default'` | `'danger'` |
| `background` | Background color | `string` | - |
| `color` | Text color | `string` | - |

## API

<!-- api:start -->

### Vue 3

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `value` | `string \\| number` | `''` |  |
| `max` | `number` | `99` |  |
| `dot` | `boolean` | `false` |  |
| `show` | `boolean` | `true` |  |
| `type` | `'primary' \\| 'success' \\| 'warning' \\| 'danger' \\| 'info' \\| 'default'` | `'danger'` |  |
| `background` | `string` | - |  |
| `color` | `string` | - |  |

### Vue 2

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `value` | `[String, Number]` | `''` |  |
| `max` | `Number` | `99` |  |
| `dot` | `Boolean` | `false` |  |
| `show` | `Boolean` | `true` |  |
| `type` | `String` | `'danger'` |  |
| `background` | `String` | `undefined` |  |
| `color` | `String` | `undefined` |  |

### React

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `value` | `string \| number` | `''` |  |
| `max` | `number` | `99` |  |
| `dot` | `boolean` | `false` |  |
| `show` | `boolean` | `true` |  |
| `type` | `BadgeType` | `'danger'` |  |
| `background` | `string` | - |  |
| `color` | `string` | - |  |
| `children` | `React.ReactNode` | - |  |

<!-- api:end -->
