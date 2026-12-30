# Installation

Each framework ships as an independent package. Install the one that matches your project — they have no runtime dependency on each other.

## Vue 3

```bash
npm install simplewidget-for-vue3
# or
pnpm add simplewidget-for-vue3
# or
yarn add simplewidget-for-vue3
```

Requires `vue@^3.2`.

## Vue 2

```bash
npm install simplewidget-for-vue2
```

Requires `vue@^2.6.14`. Vue 2 and Vue 3 packages can coexist in a monorepo — they are separate packages with separate peer dependency ranges.

## React

```bash
npm install simplewidget-for-react
```

Requires `react@^18` or `react@^19` and `react-dom` at the same major version.

## Flutter

```bash
flutter pub add simple_widget
```

The Flutter package is currently a preview with the Button component and the shared token set.

## Usage

### Vue 3

Register components globally, or import them individually.

```ts
// main.ts
import { createApp } from 'vue';
import SimpleWidget from 'simplewidget-for-vue3';
import 'simplewidget-for-vue3/dist/style.css';

createApp(App).use(SimpleWidget).mount('#app');
```

```vue
<script setup lang="ts">
import { SButton } from 'simplewidget-for-vue3';
</script>

<template>
  <SButton type="primary">Primary</SButton>
</template>
```

### Vue 2

```ts
// main.ts
import Vue from 'vue';
import SimpleWidget from 'simplewidget-for-vue2';
import 'simplewidget-for-vue2/dist/style.css';

Vue.use(SimpleWidget);
```

```vue
<script lang="ts">
import { SButton } from 'simplewidget-for-vue2';

export default {
  components: { SButton },
};
</script>
```

### React

```tsx
import { SButton } from 'simplewidget-for-react';
import 'simplewidget-for-react/dist/style.css';

export default function App() {
  return <SButton type="primary">Primary</SButton>;
}
```

### Flutter

```dart
import 'package:simple_widget/simple_widget.dart';

SButton(
  type: SButtonType.primary,
  child: const Text('Primary'),
);
```

## Styles

Each package ships its stylesheets as a single CSS file that you import once, at your application's entry point:

```ts
import 'simplewidget-for-vue3/dist/style.css';
```

The icon font is bundled with that stylesheet — no separate font loading step is needed.

## TypeScript

The Vue and React packages ship their own type declarations; no `@types/` package is required.

## Next

- [Quick Start](/guide/quickstart)
- [Theming](/guide/theming)
