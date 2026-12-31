# Migration Guide

The same component, expressed the way each framework expects it. Use this page when moving between frameworks, or when moving between Vue 2 and Vue 3.

## Two-way binding

| Concept | Vue 3 | Vue 2 | React |
| --- | --- | --- | --- |
| Value prop | `modelValue` | `modelValue` (remapped from `value` via `model`) | `value` |
| Change event | `update:modelValue` | `update:modelValue` (remapped from `change`) | `onChange` |
| Checked (boolean) | `modelValue` | `modelValue` | `checked` |

```vue
<!-- Vue 3 -->
<SSelect v-model="city">
  <SOption label="Beijing" value="beijing" />
</SSelect>
```

```vue
<!-- Vue 2 — same markup -->
<SSelect v-model="city">
  <SOption label="Beijing" value="beijing" />
</SSelect>
```

```tsx
/* React */
<SSelect value={city} onChange={setCity}>
  <SOption label="Beijing" value="beijing" />
</SSelect>
```

Vue 2 components declare a `model` option so that `v-model` maps to the same
`modelValue` / `update:modelValue` contract as Vue 3 — the markup is identical
across the two.

## Events

Vue components emit; React components take a callback prop.

| Event | Vue 3 | Vue 2 | React |
| --- | --- | --- | --- |
| Value changed | `@update:modelValue` | `@update:modelValue` | `onChange` |
| Closed | `@close` | `@close` | `onClose` |
| Visible toggled | `@visibleChange` | `@visibleChange` | `onVisibleChange` |
| Confirm box confirmed | `:on-confirm` | `:on-confirm` | `onConfirm` |
| Confirm box cancelled | `:on-cancel` | `:on-cancel` | `onCancel` |

The confirm box takes its callbacks as props in every framework, so that a
confirmation reads the same wherever it is written. Vue 2 used to emit
`confirm` and `cancel` as well; those events were removed, because they
duplicated the props.

The full event-by-event comparison is in
[API Consistency](/guide/api-consistency).

## Slots

Slot names are identical in Vue and React; React uses a `prefix`/`suffix`
prop or a `children` render prop where Vue uses a scoped slot.

| Purpose | Vue | React |
| --- | --- | --- |
| Plain content | `<slot />` | `{children}` |
| Named slot | `<slot name="prefix" />` | `prefix={...}` prop |
| Scoped slot | `<slot :close="close" />` | `renderClose={() => ...}` prop |

## Refs and instance methods

Vue 3 exposes imperative methods with `defineExpose`; React uses a ref.

| Component | Vue 3 | React |
| --- | --- | --- |
| `CountDown` | `start()` `stop()` `reset()` | `ref.current.start()` etc. |
| `Dialog` | `open()` `close()` | `visible` + `onClose` prop |
| `Form` | `validate()` `resetFields()` | `ref.current.validate()` |

## What is not shared

Two areas deliberately differ, because the underlying platforms differ:

**Imperative services.** `Message`, `Notification` and `ConfirmBox` exist as
components in every framework. Vue additionally exposes programmatic
`showMessage()` / `showNotification()` helpers, which the React package
mirrors with matching functions.

**Rendering of portals.** `appendToBody` on `Dialog` and `ImagePreview`
behaves the same, but the mechanism differs: Vue uses `<teleport>`, React uses
a DOM portal, and Vue 2 uses a manual DOM move (Vue 2.6 has no `<teleport>`).

## Migrating from the earlier SimpleWidget releases

The event names and payloads were aligned across the three packages, which
changed a few APIs. If you are coming from a release before that, these are
the renames:

| Was | Now | Packages affected |
| --- | --- | --- |
| `@limit` | `@exceed` — the payload is now `(files, limit)` | Vue 2 |
| `@pageSizeChange` | `@sizeChange` | Vue 2 |
| `@check` with a keys array | `@check` with `(node, checked)` | Vue 2 |
| `@confirm` / `@cancel` on the confirm box | `:on-confirm` / `:on-cancel` | Vue 2 |
| `onPageSizeChange` | `onSizeChange` | React |
| `onChange` with a `FileList` | `onChange` with a `File[]` | React |
| `onExceed(files, current)` | `onExceed(files, limit)` | React |
| `onCheck(keys, node)` | `onCheck(node, checked)` | React |
| `size="medium"` | `size="middle"` | React |

## Migrating an existing app to SimpleWidget

1. Install the package and import its stylesheet once, at your entry point.
2. Register the components — globally with the plugin, or per-file with named imports.
3. Map your existing component names to the `S`-prefixed names (`Select` → `SSelect`).
4. Replace native `v-model` / `value` bindings with the framework's convention above.
5. Replace any `innerHTML`-based toast implementation with `showMessage()` — the library renders user text as text, never as HTML.

## Component availability

Not every component is available in every package. See
[Component Status](/guide/status).
