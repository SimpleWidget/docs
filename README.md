# SimpleWidget

A cross-framework component library: **one component model, expressed in Vue 3, Vue 2, React and Flutter.**

A `Select` behaves the same way in all of them. Only the syntax differs — `v-model` and `$emit` in Vue, `value` and `onChange` in React.

- **58 components** in each of the three web packages
- **One design token set** driving the SCSS, CSS variables, TypeScript and Dart implementations
- **TypeScript first** — typed props and events, declarations shipped
- **Themeable** — every colour and size resolves to a token

## Documentation

**[→ Read the documentation](https://simplewidget.github.io/docs/)** — installation, quick start, every component, theming, migration between frameworks.

## The packages

| Package | Repository | State |
| --- | --- | --- |
| `simplewidget-for-vue3` | [SimpleWidget_for_vue3](https://github.com/SimpleWidget/SimpleWidget_for_vue3) | Release |
| `simplewidget-for-vue2` | [SimpleWidget_for_vue2](https://github.com/SimpleWidget/SimpleWidget_for_vue2) | Release |
| `simplewidget-for-react` | [SimpleWidget_for_React](https://github.com/SimpleWidget/SimpleWidget_for_React) | Release |
| `simple_widget` (Flutter) | [SimpleWidget_for_Flutter](https://github.com/SimpleWidget/SimpleWidget_for_Flutter) | Preview — Button only |

Supporting repositories:

| Repository | Purpose |
| --- | --- |
| [design-tokens](https://github.com/SimpleWidget/design-tokens) | the shared token source of truth |
| [docs](https://github.com/SimpleWidget/docs) | this documentation site |

## Quick start

```bash
npm install simplewidget-for-vue3   # or -vue2, or -react
```

```ts
// main.ts
import { createApp } from 'vue';
import SimpleWidget from 'simplewidget-for-vue3';
import 'simplewidget-for-vue3/dist/style.css';

createApp(App).use(SimpleWidget).mount('#app');
```

```tsx
// React
import { SButton } from 'simplewidget-for-react';
import 'simplewidget-for-react/dist/style.css';

export default function App() {
  return <SButton type="primary">Primary</SButton>;
}
```

## How the frameworks relate

**Vue 3 is the reference implementation.** The Vue 2 and React packages were ported from it. When they disagree, Vue 3 is right unless the difference is inherent to the platform.

Fourteen behaviours are required to match across all three packages — the slider drag, the upload limit, the tree checkbox, the pagination input guard, and so on. They are listed in the [roadmap](https://github.com/SimpleWidget/docs/blob/master/guide/roadmap.md).

## Working on SimpleWidget

Each package is its own repository with its own pull requests. The [roadmap](https://github.com/SimpleWidget/docs/blob/master/guide/roadmap.md) records the acceptance criteria and the phase breakdown; [contributing](https://github.com/SimpleWidget/docs/blob/master/guide/contributing.md) covers the workflow.

The design tokens are generated — edit `tokens.json` and run `npm run build`, never edit the generated files.

## License

MIT
