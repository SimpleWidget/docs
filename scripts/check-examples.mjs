/**
 * Checks the code examples on the component pages.
 *
 * The examples are the part of the documentation a reader is most likely
 * to copy verbatim, so an attribute that the component does not have is
 * worse than a wrong sentence in the prose: it looks right and silently
 * does nothing.
 *
 * Every attribute is checked against the component whose tag it sits on,
 * so an attribute that belongs to a child component — `to` on a
 * breadcrumb item, `label` on a form item — is not mistaken for one that
 * belongs to the page's own component.
 *
 *   node scripts/check-examples.mjs          # report the problems
 *   node scripts/check-examples.mjs --check  # fail instead of reporting
 */
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const docsRoot = resolve(here, '..');
const workspace = resolve(docsRoot, '..');

const check = process.argv.includes('--check');

/* ------------------------------------------------------------------ *
 * the props of every component
 * ------------------------------------------------------------------ */
const FRAMEWORKS = [
  {
    key: 'vue3',
    label: 'Vue 3',
    dir: (name) => resolve(workspace, `SimpleWidget_for_vue3/packages/base/${name}/${name}.vue`),
  },
  {
    key: 'vue2',
    label: 'Vue 2',
    dir: (name) => resolve(workspace, `SimpleWidget_for_vue2/packages/base/${name}/${name}.vue`),
  },
  {
    key: 'react',
    label: 'React',
    dir: (name) => resolve(workspace, `SimpleWidget_for_React/src/components/base/${name}/${name}.tsx`),
    // Some React components keep their props in a sibling context file.
    extra: (name) => {
      const dir = resolve(workspace, `SimpleWidget_for_React/src/components/base/${name}`);
      for (const ext of ['.tsx', '.ts']) {
        const file = resolve(dir, `${name}-context${ext}`);
        if (existsSync(file)) return file;
      }
      return null;
    },
  },
];

/** The attributes that belong to the DOM rather than to a component. */
const DOM_ATTRIBUTES = new Set([
  'class', 'className', 'style', 'id', 'key', 'ref', 'slot', 'title', 'lang', 'dir',
  'href', 'src', 'alt', 'target', 'rel', 'type', 'name', 'value', 'width',
  'height', 'viewBox', 'fill', 'stroke', 'stroke-width', 'cx', 'cy', 'r',
  'x', 'x1', 'x2', 'y', 'y1', 'y2', 'd', 'points', 'transform', 'opacity',
  'fill-rule', 'clip-rule', 'stroke-linecap', 'stroke-linejoin', 'xmlns',
  'placeholder', 'disabled', 'checked', 'readonly', 'maxlength', 'min',
  'max', 'step', 'rows', 'cols', 'for', 'autocomplete', 'color', 'size',
]);

/** The Vue-only bindings that are not props. */
const VUE_DIRECTIVES = new Set([
  'v-if', 'v-else', 'v-else-if', 'v-for', 'v-show', 'v-model', 'v-html',
  'v-text', 'v-bind', 'v-on', 'v-slot', 'v-pre', 'v-cloak', 'v-once',
]);

/** Reads the prop names out of one component source file. */
function propsOf(file, extraFile) {
  if (!existsSync(file)) return null;

  const names = new Set();
  const sources = [readFileSync(file, 'utf8')];
  if (extraFile && existsSync(extraFile)) sources.push(readFileSync(extraFile, 'utf8'));
  for (const src of sources) {

  // A TypeScript interface or type literal: `foo?: string;`
  for (const m of src.matchAll(/^\s{2}(\w+)\??\s*:/gm)) names.add(m[1]);
  // A Vue 2 options object: `foo: { type: String }`
  for (const m of src.matchAll(/^\s{4}(\w+)\s*:\s*\{/gm)) names.add(m[1]);
  // A React props interface with a leading `export interface X {`
  for (const m of src.matchAll(/^\s+(\w+)\??\s*:\s*[^;{]+;/gm)) names.add(m[1]);
  }

  return names;
}

/**
 * Reads the emitted event names out of one component source file.
 *
 * Only the Vue components emit; the React ones take a callback prop.
 */
function eventsOf(file) {
  if (!existsSync(file)) return null;

  const src = readFileSync(file, 'utf8');
  const names = new Set();

  // `defineEmits<{ (e: 'change', …): void }>()`
  for (const m of src.matchAll(/\(\s*e\s*:\s*'([^']+)'/g)) names.add(m[1]);
  // `emits: ['change', 'remove']`
  for (const m of src.matchAll(/emits\s*:\s*\[([^\]]*)\]/g)) {
    for (const x of m[1].matchAll(/'([^']+)'/g)) names.add(x[1]);
  }
  // `$emit('change')`
  for (const m of src.matchAll(/\$emit\(\s*'([^']+)'/g)) names.add(m[1]);

  return names;
}

/**
 * The `model` option of a Vue 2 component.
 *
 * It decides what `v-model` binds to: without it, `v-model` is the prop
 * `value` and the event `input`.
 */
function modelOf(file) {
  if (!existsSync(file)) return null;

  const src = readFileSync(file, 'utf8');
  const m = /model\s*:\s*\{[\s\S]*?\bprop\s*:\s*'([^']+)'[\s\S]*?\bevent\s*:\s*'([^']+)'[\s\S]*?\}/.exec(src);
  if (m) return { prop: m[1], event: m[2] };

  const reversed = /model\s*:\s*\{[\s\S]*?\bevent\s*:\s*'([^']+)'[\s\S]*?\bprop\s*:\s*'([^']+)'[\s\S]*?\}/.exec(src);
  if (reversed) return { prop: reversed[2], event: reversed[1] };

  return { prop: 'value', event: 'input' };
}

/**
 * The component names, keyed by the tag they are used as. `SConfirmBox`
 * and `confirm-box` are the same component.
 */
const components = new Map(); // tag -> { name, props: Set }
{
  const base = resolve(workspace, 'SimpleWidget_for_vue3/packages/base');
  if (existsSync(base)) {
    for (const entry of readdirSync(base)) {
      if (!existsSync(resolve(base, entry, `${entry}.vue`))) continue;

      // `confirm-box` becomes `SConfirmBox`.
      const tag = `S${entry
        .replace(/-([a-z])/g, (_, c) => c.toUpperCase())
        .replace(/^./, (c) => c.toUpperCase())}`;
      const perFramework = {};
      const perFrameworkEvents = {};
      const perFrameworkModel = {};
      for (const fw of FRAMEWORKS) {
        const props = propsOf(fw.dir(entry), fw.extra && fw.extra(entry));
        if (props) perFramework[fw.key] = props;
        const events = eventsOf(fw.dir(entry));
        if (events) perFrameworkEvents[fw.key] = events;
        if (fw.key === 'vue2') perFrameworkModel[fw.key] = modelOf(fw.dir(entry));
      }
      components.set(tag, { name: entry, perFramework, perFrameworkEvents, perFrameworkModel });
    }
  }
}

/* ------------------------------------------------------------------ *
 * the examples
 * ------------------------------------------------------------------ */
const problems = [];

/**
 * The attributes of one opening element.
 *
 * A regular expression is not enough: a JSX value can contain an arrow
 * function, a nested element and a string at the same time, and each of
 * those contains a character that would otherwise end the tag early. So
 * the attributes are read with a small scanner that keeps track of the
 * braces and the quotes.
 */
function readAttributes(text, from) {
  const attrs = [];
  let i = from;

  const isSpace = (c) => c === ' ' || c === '\t' || c === '\n' || c === '\r';

  while (i < text.length) {
    while (i < text.length && isSpace(text[i])) i++;
    if (i >= text.length) break;

    const c = text[i];
    if (c === '>' || c === '/') break;

    // The name.
    let raw = '';
    while (i < text.length && !isSpace(text[i]) && text[i] !== '=' && text[i] !== '>' && text[i] !== '/') {
      raw += text[i++];
    }
    if (!raw) {
      i++;
      continue;
    }

    // The value.
    let j = i;
    while (j < text.length && isSpace(text[j])) j++;
    let value = null;
    if (text[j] === '=') {
      j++;
      while (j < text.length && isSpace(text[j])) j++;
      if (text[j] === '"' || text[j] === "'") {
        const quote = text[j++];
        let v = '';
        while (j < text.length && text[j] !== quote) v += text[j++];
        value = v;
        j++;
      } else if (text[j] === '{') {
        // A brace expression — the braces are matched, so a nested element
        // or an arrow function inside it is read as part of the value.
        let depth = 0;
        let v = '';
        while (j < text.length) {
          const ch = text[j];
          if (ch === '{') depth++;
          else if (ch === '}') {
            depth--;
            if (depth === 0) {
              j++;
              break;
            }
          }
          v += ch;
          j++;
        }
        value = v;
      } else {
        // A bare value.
        let v = '';
        while (j < text.length && !isSpace(text[j]) && text[j] !== '>') v += text[j++];
        value = v;
      }
      i = j;
    }

    attrs.push({ raw, value });
  }

  return attrs;
}

/** The tag and the attributes of one opening element. */
function openingTags(text) {
  const tags = [];

  const re = /<(S[A-Za-z0-9]+|s-[a-z0-9-]+|div|span|p|a|button|input|img|svg|circle|line|ul|li|table|tr|td|th|form|label|template|slot|strong|code|h[1-6])\b/g;
  for (const m of text.matchAll(re)) {
    const attrs = [];
    for (const a of readAttributes(text, m.index + m[0].length)) {
      const raw = a.raw;
      if (!raw) continue;
      // `v-model` is checked on its own further down.
      if (raw === 'v-model' || raw.startsWith('v-model.')) {
        attrs.push({ name: raw, raw, event: false });
        continue;
      }
      if (raw.startsWith('v-')) continue;
      // A bound attribute: `:foo="x"` or `v-bind:foo="x"`
      const name = raw.replace(/^:/, '').replace(/^@/, '');
      if (!name) continue;
      // A Vue 2 slot: `<SLayout .Sider="…">`
      if (name.startsWith('.')) continue;
      attrs.push({ name, raw, event: raw.startsWith('@') || raw.startsWith('v-on:') });
    }
    tags.push({ tag: m[1], attrs });
  }
  return tags;
}

/**
 * The framework each example belongs to.
 *
 * The pages put the examples under a `::: details Vue3` — or `Vue2`, or
 * `React` — marker, so the block that follows is that framework's. It
 * matters: a prop that only the Vue components have would otherwise pass
 * in a React example.
 */
function frameworksOf(text) {
  const markers = [...text.matchAll(/^::: details (Vue ?3|Vue ?2|React)\s*$/gm)].map(
    (m) => ({ at: m.index, name: m[1].replace(/\s/g, '').toLowerCase() })
  );

  const blocks = [];
  for (const m of text.matchAll(/```(?:vue|tsx|jsx|html)\n([\s\S]*?)```/g)) {
    let name = null;
    for (const marker of markers) {
      if (marker.at < m.index) name = marker.name;
      else break;
    }
    blocks.push({ code: m[1], framework: name });
  }
  return blocks;
}

for (const page of readdirSync(resolve(docsRoot, 'components')).filter((f) => f.endsWith('.md'))) {
  const file = resolve(docsRoot, 'components', page);
  const text = readFileSync(file, 'utf8');

  // Only the examples, not the API tables.
  const blocks = frameworksOf(text);
  if (!blocks.length) continue;

  const reported = new Set();

  for (const { code, framework } of blocks) {
    for (const { tag, attrs } of openingTags(code)) {
      const component = components.get(tag);
      if (!component) continue;

      for (const { name, event, raw } of attrs) {
        const camel = name.replace(/-([a-z])/g, (_, c) => c.toUpperCase());

        const frameworks = framework
          ? [framework === 'react' ? 'react' : framework]
          : Object.keys(component.perFramework);

        // `v-model` binds a prop and listens for an event. Which prop and
        // which event depends on the framework: Vue 3 uses `modelValue` and
        // `update:modelValue`, Vue 2 uses the `model` option of the
        // component.
        if (raw === 'v-model' || raw.startsWith('v-model.')) {
          if (framework === 'react') continue;

          const argument = raw.startsWith('v-model.') ? raw.slice('v-model.'.length) : null;

          const bound = frameworks.some((key) => {
            const props = component.perFramework[key];
            const events = component.perFrameworkEvents[key];
            if (!props || !events) return false;

            let target = argument;
            let event = null;

            if (key === 'vue2') {
              const model = component.perFrameworkModel[key];
              if (!argument) {
                target = model.prop;
                event = model.event;
              } else {
                target = argument;
                event = `update:${argument}`;
              }
            } else {
              target = argument || 'modelValue';
              event = `update:${target}`;
            }

            if (!props.has(target)) return false;
            // The event has to be emitted as well, or the binding never
            // reports a change.
            return [...events].some((e) => e === event);
          });
          if (bound) continue;

          if (reported.has(raw)) continue;
          reported.add(raw);
          problems.push({ page: page.replace(/\.md$/, ''), tag, name: raw, kind: 'prop' });
          continue;
        }

        if (event) {
          // An event handler. Only the Vue components emit; the React ones
          // take a callback prop, which is checked below.
          if (framework === 'react') continue;

          const known = frameworks.some((key) => {
            const events = component.perFrameworkEvents[key];
            return events && [...events].some((e) => e === name || e === camel);
          });
          if (known) continue;

          if (reported.has(name)) continue;
          reported.add(name);
          problems.push({ page: page.replace(/\.md$/, ''), tag, name, kind: 'event' });
          continue;
        }

        if (DOM_ATTRIBUTES.has(name)) continue;
        if (VUE_DIRECTIVES.has(name)) continue;

        const known = frameworks.some((key) => {
          const props = component.perFramework[key];
          return props && (props.has(name) || props.has(camel));
        });
        if (known) continue;

        if (reported.has(name)) continue;
        reported.add(name);
        problems.push({ page: page.replace(/\.md$/, ''), tag, name, kind: 'prop' });
      }
    }
  }
}

if (!problems.length) {
  console.log('Every attribute and event in the examples exists on the component it is used on.');
  process.exit(0);
}

console.log('Attributes and events in the examples that the component does not have:\n');
const byPage = new Map();
for (const p of problems) {
  if (!byPage.has(p.page)) byPage.set(p.page, []);
  byPage.get(p.page).push(p);
}
for (const [page, items] of byPage) {
  console.log(`  ${page}`);
  for (const i of items) {
    console.log(`    <${i.tag} ${i.kind === 'event' ? '@' : ''}${i.name}="…">`);
  }
}

console.log(`\n${problems.length} problem(s) across ${byPage.size} page(s).`);
if (check) process.exit(1);
