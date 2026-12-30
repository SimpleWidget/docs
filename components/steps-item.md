# Steps Item

A step for [Steps](/components/steps). Must be used as a direct child of `SSteps`; the step number is assigned automatically by registration order.

## Basic Usage

::: details Vue3

```vue
<SSteps :current="1">
  <SStepsItem title="Submit" description="Fill in the form" />
  <SStepsItem title="Review" description="Check the details" />
  <SStepsItem title="Done" description="Wait for approval" />
</SSteps>
```

:::

::: details Vue2

```vue
<SSteps :current="1">
  <SStepsItem title="Submit" description="Fill in the form" />
  <SStepsItem title="Review" description="Check the details" />
  <SStepsItem title="Done" description="Wait for approval" />
</SSteps>
```

:::

::: details React

```tsx
<SSteps current={1}>
  <SStepsItem title="Submit" description="Fill in the form" />
  <SStepsItem title="Review" description="Check the details" />
  <SStepsItem title="Done" description="Wait for approval" />
</SSteps>
```

:::

## Props

| Name | Description | Type | Default |
|------|-------------|------|---------|
| title | Step title | `string` (required) | - |
| description | Step description | `string` | - |
| status | Explicit status; overrides the status derived from the parent's `current` | `'wait' \| 'active' \| 'finish' \| 'error'` | `'wait'` |

## API

<!-- api:start -->

### Vue 3

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `title` | `string` | - | yes |
| `description` | `string` | `''` |  |
| `status` | `'wait' \\| 'active' \\| 'finish' \\| 'error'` | `undefined` |  |

### Vue 2

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `title` | `String` | - | yes |
| `description` | `String` | `''` |  |
| `status` | `String` | `undefined` |  |

### React

**Props**

| Name | Type | Default | Required |
| --- | --- | --- | --- |
| `title` | `string` | - | yes |
| `description` | `string` | - |  |
| `status` | `StepsStatus` | - |  |
| `index` | `number` | `0` |  |
| `children` | `React.ReactNode` | - |  |

<!-- api:end -->
