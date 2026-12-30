# Quick Start

A short tour of the API, in each framework.

## Two-way binding

The most common interaction in the library is a value the user edits and the app reads back.

### Vue 3

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { SInput, SSelect, SOption, SSwitch } from 'simplewidget-for-vue3';

const name = ref('');
const city = ref('');
const subscribed = ref(false);
</script>

<template>
  <SInput v-model="name" placeholder="Your name" clear />
  <SSelect v-model="city" placeholder="Where do you live?">
    <SOption label="Beijing" value="beijing" />
    <SOption label="Shanghai" value="shanghai" />
  </SSelect>
  <SSwitch v-model="subscribed" />
</template>
```

### Vue 2

Vue 2 has no `v-model` argument, so the library uses the `model` option to remap it to the same `modelValue`/`update:modelValue` contract as Vue 3:

```vue
<template>
  <SInput v-model="name" placeholder="Your name" clear />
</template>
```

### React

React uses `value` + `onChange`:

```tsx
import { useState } from 'react';
import { SInput, SSelect, SOption, SSwitch } from 'simplewidget-for-react';

export default function App() {
  const [name, setName] = useState('');
  const [city, setCity] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  return (
    <>
      <SInput value={name} onChange={setName} placeholder="Your name" clear />
      <SSelect value={city} onChange={setCity} placeholder="Where do you live?">
        <SOption label="Beijing" value="beijing" />
        <SOption label="Shanghai" value="shanghai" />
      </SSelect>
      <SSwitch checked={subscribed} onChange={setSubscribed} />
    </>
  );
}
```

## Composition and slots

Components are composed with slots in Vue and with children in React. The slot names are identical across the two frameworks.

### Vue 3

```vue
<SSelect v-model="city">
  <template #prefix>
    <span>🏙</span>
  </template>
  <SOption label="Beijing" value="beijing" />
</SSelect>
```

### React

```tsx
<SSelect value={city} onChange={setCity} prefix={<span>🏙</span>}>
  <SOption label="Beijing" value="beijing" />
</SSelect>
```

## Imperative APIs

`Message`, `Notification` and `ConfirmBox` are available both as components and as programmatic services.

```ts
// Vue 3
import { showMessage, showNotification } from 'simplewidget-for-vue3';

showMessage({ message: 'Saved', type: 'success' });
showNotification({ title: 'Deploy', message: 'Build 412 is live' });
```

```tsx
// React
import { showMessage, showNotification } from 'simplewidget-for-react';

showMessage({ message: 'Saved', type: 'success' });
showNotification({ title: 'Deploy', message: 'Build 412 is live' });
```

Text passed to these services is always rendered as text, never as HTML.

## Form validation

`Form` and `FormItem` provide the shared model and label layout to their children.

```vue
<SForm :model="model" label-width="120px">
  <SFormItem label="Email" prop="email">
    <SInput v-model="model.email" />
  </SFormItem>
</SForm>
```

## Next

- [Theming](/guide/theming) — restyle the whole library with tokens
- [Migration Guide](/guide/migration) — move between frameworks or between Vue 2 and Vue 3
