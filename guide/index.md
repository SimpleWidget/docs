# Introduction

SimpleWidget is a cross-framework component library that provides the same component model to **Vue 3**, **Vue 2**, **React** and **Flutter**. A `Select` behaves the same way in all of them; only the syntax differs.

## What "cross-framework" means here

Every component in this library has a single definition of intent:

- the same **props** with the same names, types and defaults
- the same **events**, emitted with the same payloads
- the same **slots** (Vue) / **children and render props** (React)
- the same **visual result**, driven by one shared set of design tokens

Where a framework has no equivalent for something, the library uses the closest idiom rather than inventing a hybrid API — so a Vue developer sees `v-model` and `$emit`, and a React developer sees `value` and `onChange`. The [Migration Guide](/guide/migration) maps them side by side.

## Status

The three web packages carry the full component set. Flutter currently ships the design tokens and the Button component, and is being filled in — see the [Component Status](/guide/status) page for the exact per-framework matrix.

| Package | Components | State |
| --- | --- | --- |
| `simplewidget-for-vue3` | 58 | Release |
| `simplewidget-for-vue2` | 58 | Release |
| `simplewidget-for-react` | 58 | Release |
| `simple_widget` (Flutter) | 1 | Preview — Button only |

## Design principles

**Tokens first.** Colours, spacing and radii live in `design-tokens/` and are compiled to SCSS variables, CSS custom properties, a TypeScript constant and a Dart class. A component never hardcodes a hex value.

**One behaviour per component.** If a component behaves one way in Vue and another way in React, that is a bug, not a framework difference. The Vue 3 package is the reference implementation; the other packages are held to it.

**Composable over configurable.** Prefer slots and composition to a growing list of boolean props. Where a prop exists, it exists in every framework.

**Accessible by default.** Interactive elements are real `<button>`, `<input>` and `<a>` elements, are keyboard reachable, and carry the ARIA attributes their role requires.

## Next steps

- [Installation](/guide/install) — add SimpleWidget to your project
- [Quick Start](/guide/quickstart) — a working example in each framework
- [Theming](/guide/theming) — tokens, CSS variables and custom themes
- [Component Status](/guide/status) — what is available where
