# Tooltip

Tooltip information component.

## Basic Usage

::: details Vue3

```vue
<STooltip content="Tooltip content">
  <span>Hover me</span>
</STooltip>
```

:::

::: details Vue2

```vue
<STooltip content="Tooltip content">
  <span>Hover me</span>
</STooltip>
```

:::

::: details React

```tsx
<STooltip content="Tooltip content">
  <span>Hover me</span>
</STooltip>
```

:::

## Props

| Name | Description | Type | Default |
| --- | --- | --- | --- |
| `content` | Tooltip content | `string \\| number` | - |
| `position` | Tooltip position | `'top' \\| 'bottom' \\| 'right' \\| 'left'` | `'bottom'` |
| `disabled` | Disabled state | `boolean` | - |
| `state` | Trigger mode | `'hover' \\| 'active' \\| 'always'` | `'hover'` |
| `noArrow` | Hide the arrow | `boolean` | - |
| `bold` | Bold text | `boolean` | - |
| `bright` | Bright theme | `boolean` | - |
| `background` | Background color | `string` | - |
| `fontColor` | Text color | `string` | - |

## API

<!-- api:start -->

### Vue 3

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `content` | `string \\| number` | - |  |
| `position` | `'top' \\| 'bottom' \\| 'right' \\| 'left'` | `'bottom'` |  |
| `disabled` | `boolean` | - |  |
| `state` | `'hover' \\| 'active' \\| 'always'` | `'hover'` |  |
| `noArrow` | `boolean` | - |  |
| `bold` | `boolean` | - |  |
| `bright` | `boolean` | - |  |
| `background` | `string` | - |  |
| `fontColor` | `string` | - |  |

### Vue 2

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `content` | `[String, Number]` | `''` |  |
| `position` | `String` | `'bottom'` |  |
| `disabled` | `Boolean` | `false` |  |
| `state` | `String` | `'hover'` |  |
| `noArrow` | `Boolean` | `false` |  |
| `bold` | `Boolean` | `false` |  |
| `bright` | `Boolean` | `false` |  |
| `background` | `String` | `''` |  |
| `fontColor` | `String` | `''` |  |

### React

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `content` | `string \| number` | `''` |  |
| `position` | `TooltipPosition` | `'bottom'` |  |
| `disabled` | `boolean` | `false` |  |
| `state` | `TooltipState` | `'hover'` |  |
| `noArrow` | `boolean` | `false` |  |
| `bold` | `boolean` | `false` |  |
| `bright` | `boolean` | `false` |  |
| `background` | `string` | `''` |  |
| `fontColor` | `string` | `''` |  |
| `children` | `React.ReactNode` | - |  |

<!-- api:end -->
