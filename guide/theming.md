# Theming

Every colour and size in SimpleWidget resolves to a design token. Theming means
overriding those tokens — not overriding component selectors.

## Where the tokens live

The canonical values are in the
[`design-tokens`](https://github.com/SimpleWidget/design-tokens) repository,
in `tokens.json`. That file is the single source of truth; `tokens.ts`,
`tokens.scss`, `tokens.css` and `tokens.dart` are generated from it.

```
tokens.json ──▶ tokens.ts ──▶ tokens.scss ──▶ tokens.css ──▶ tokens.dart
```

## The token set

### Colours

Six semantic types — `default`, `primary`, `success`, `warning`, `danger`,
`info` — each with a base colour and four state variants:

| Group | Purpose | Example |
| --- | --- | --- |
| `colors.<type>` | solid background | `#2d5af1` |
| `colors.light.<type>` | tinted background | `#e8edfd` |
| `colors.text.<type>` | text on the solid background | `#ffffff` |
| `colors.text.light.<type>` | text on the tinted background | `#2d5af1` |
| `colors.hover.<type>` | background on hover | `#5d80f1` |
| `colors.active.<type>` | background while pressed | `#2846c9` |

### Sizes

| Name | Height | Font size |
| --- | --- | --- |
| `large` | 40px | 15px |
| `middle` | 35px | 14px |
| `small` | 30px | 13px |
| `mini` | 25px | 12px |

`borderRadius` is `2px`.

> The size name is **`middle`**, not `medium`.

## Applying a theme

### CSS variables

The simplest approach — override the variables on any scope.

```css
:root {
  --sw-primary: #7c3aed;
  --sw-primary-light: #ede9fe;
  --sw-hover-primary: #8b5cf6;
  --sw-active-primary: #6d28d9;
  --sw-border-radius: 6px;
}
```

Scope it to a subtree to theme part of an application:

```css
.dark-panel {
  --sw-default: #2a2a2e;
  --sw-text-default: #f4f4f5;
  --sw-border-radius: 10px;
}
```

### SCSS variables

If you compile the styles yourself, override the SCSS variables before
importing the theme:

```scss
$sw-primary: #7c3aed;
$sw-border-radius: 6px;

@use 'simplewidget-for-vue3/packages/theme' as theme;
```

### TypeScript

```ts
import { colors } from 'simplewidget-design-tokens';

const accent = colors.primary;
```

### Flutter

```dart
Container(
  color: SimpleWidgetTokens.primary,
  child: const Text('Themed'),
);
```

## Building a custom theme properly

If you are maintaining a fork rather than overriding at runtime:

1. Edit `tokens.json` in the `design-tokens` repository
2. Run `npm run build` to regenerate the four derived files
3. Run `npm run validate` to confirm nothing drifted
4. Commit `tokens.json` **and** the regenerated files together

## Rules for contributors

- **Never hardcode a colour in a component.** If a component needs a colour
  that no token covers, add a token.
- **Never derive a colour from another colour.** `lighten($primary, 10%)` does
  not produce a token value and drifts from the other packages. Use the
  `hover` / `active` tokens.
- **The token set is the contract between the four packages.** Changing a token
  changes the appearance in all of them at once — that is the point.

## Next

- [Component Status](/guide/status) — what is available where
- [Roadmap](/guide/roadmap) — planned work
