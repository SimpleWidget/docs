# Contributing

SimpleWidget is developed in **Vue 3** and ported to **Vue 2** and **React**.
The Flutter package is being filled in separately.

## Repository layout

| Repository | Default branch | Role |
| --- | --- | --- |
| `SimpleWidget_for_vue3` | `main` | reference implementation |
| `SimpleWidget_for_vue2` | `main` | Vue 2 port |
| `SimpleWidget_for_React` | `main` | React port |
| `SimpleWidget_for_Flutter` | `main` | Flutter package |
| `design-tokens` | `main` | the shared design tokens |
| `docs` | `master` | this documentation site |

## The one rule that matters

**Vue 3 is the reference implementation.** When the Vue, Vue 2 and React
packages disagree, Vue 3 is right unless a difference is inherent to the
platform (Vue slots vs React children, `<teleport>` vs a portal, and so on).

When you change a component's behaviour in Vue 3, port the change to Vue 2 and
React in the same pull request. A component that behaves differently across
packages is a bug.

The behaviours that must match across all three are listed in the
[Roadmap](/guide/roadmap) under "跨框架行为规范" (14 条).

## Adding a component

1. Implement it in `SimpleWidget_for_vue3` — template, props, events, styles.
2. Add a `packages/theme/<name>.scss` file and import it from the component.
   Styles come from [design tokens](/guide/theming); never hardcode a colour.
3. Add the component's `index.ts` with the `install` pattern used by the others.
4. Export it from `packages/index.ts`.
5. Add a doc page under `docs/components/` and add it to the sidebar in
   `docs/.vitepress/config.ts`.
6. Port to Vue 2 and React.
7. Add at least one test per package.

## Making a change

1. Branch from `main` — `feat/`, `fix/`, `docs/`, `chore/`.
2. Keep the change scoped; one concern per pull request.
3. Conventional commit messages: `fix(vue3):`, `feat(react):`, `docs:`, `ci:`.
4. Open a pull request against `main` and describe what changed and why.
5. CI must pass: lint, typecheck, tests, build.

## Before you open a pull request

```bash
pnpm lint          # must be clean
pnpm typecheck     # 0 errors
pnpm test:run      # all green
pnpm build         # must succeed
```

For the tokens repository:

```bash
npm run build      # regenerate tokens.ts / .scss / .css / .dart
npm run validate   # no errors
```

For the docs site:

```bash
npm run build      # vitepress build — fails on dead links
```

## Adding a design token

1. Edit `tokens.json` in the `design-tokens` repository.
2. `npm run build` to regenerate the derived files.
3. `npm run validate` to confirm the framework themes still line up.
4. Commit `tokens.json` and the four generated files together.

Never edit a generated token file by hand.

## Style

- TypeScript in the Vue and React packages; strict types, no `any` unless
  there is no alternative.
- Component props are documented with their type and default value.
- Comments explain *why*, not *what*.
- No new dependencies without a reason in the pull request description.

## Reporting a bug

Open an issue on the package that has the bug, and say which frameworks you
checked. If the behaviour differs between packages, that is itself the bug —
please report it against the Vue 3 package too.

## License

MIT.
