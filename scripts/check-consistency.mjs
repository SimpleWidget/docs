#!/usr/bin/env node
/**
 * Checks that the three packages expose the same API.
 *
 * The packages were ported one after another, and each port copied whatever
 * the previous one happened to do — so the same event ended up named
 * `exceed` in one package and `limit` in another, and the same payload
 * arrived as a FileList in one and a File[] in another.
 *
 * This script reads the source of all three packages and compares the
 * exposed API component by component, against the rules in
 * guide/api-consistency.md.
 *
 * The comparison is per framework, because the frameworks spell things
 * differently on purpose:
 *
 *   - Vue emits `update:foo`, React exposes `onFooChange`
 *   - Vue binds a value with `v-model`, React with `value` + `onChange`
 *
 * Those differences are inherent to the platforms and are not divergences.
 * What must match is the *set* of things a component can do.
 *
 * Usage:
 *   node scripts/check-consistency.mjs
 */
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { resolve, join } from 'node:path';

const root = resolve(import.meta.dirname, '../..');

const PACKAGES = [
  { key: 'vue3', dir: join(root, 'SimpleWidget_for_vue3/packages/base'), ext: '.vue' },
  { key: 'vue2', dir: join(root, 'SimpleWidget_for_vue2/packages/base'), ext: '.vue' },
  { key: 'react', dir: join(root, 'SimpleWidget_for_React/src/components/base'), ext: '.tsx' },
];

/**
 * The API each component must expose.
 *
 * Every entry lists the names that satisfy it in each framework. An entry is
 * satisfied when the package declares at least one of the names. Listing
 * several alternatives is how the platform differences are expressed: React's
 * `onChange` carries both the value update and the change notification, so
 * it satisfies both `change` and `update:modelValue`.
 */
const SPEC = {
  upload: {
    'change (the accepted files)': {
      vue3: ['change'], vue2: ['change'], react: ['onChange'],
    },
    'exceed (the rejected files and the limit)': {
      vue3: ['exceed'], vue2: ['exceed'], react: ['onExceed'],
    },
    'remove (a file and its index)': {
      vue3: ['remove'], vue2: ['remove'], react: ['onRemove'],
    },
  },
  tree: {
    'select (the selected node)': {
      vue3: ['select'], vue2: ['select'], react: ['onSelect'],
    },
    'check (the node and whether it is checked)': {
      vue3: ['check'], vue2: ['check'], react: ['onCheck'],
    },
    'toggle (the key and whether it is expanded)': {
      vue3: ['toggle'], vue2: ['toggle'], react: ['onToggle'],
    },
    'the checked keys': {
      vue3: ['update:checkedKeys'], vue2: ['update:checkedKeys'], react: ['onCheckedKeysChange'],
    },
    'the expanded keys': {
      vue3: ['update:expandedKeys'], vue2: ['update:expandedKeys'], react: ['onExpandedKeysChange'],
    },
  },
  pagination: {
    'the current page': {
      vue3: ['update:current', 'change'], vue2: ['update:current', 'change'], react: ['onChange'],
    },
    'the page size': {
      vue3: ['update:pageSize', 'sizeChange'], vue2: ['update:pageSize', 'sizeChange'], react: ['onPageSizeChange', 'onSizeChange'],
    },
  },
  select: {
    'the selected value': {
      vue3: ['update:modelValue', 'change'], vue2: ['update:modelValue', 'change'], react: ['onChange'],
    },
    'focus': { vue3: ['focus'], vue2: ['focus'], react: ['onFocus'] },
    'blur': { vue3: ['blur'], vue2: ['blur'], react: ['onBlur'] },
    'clear': { vue3: ['clear'], vue2: ['clear'], react: ['onClear'] },
    'visibleChange': {
      vue3: ['visibleChange'], vue2: ['visibleChange'], react: ['onVisibleChange'],
    },
  },
  slider: {
    'the value': {
      vue3: ['update:modelValue', 'change'], vue2: ['update:modelValue', 'change'], react: ['onChange'],
    },
  },
  button: {
    click: { vue3: ['click'], vue2: ['click'], react: ['onClick'] },
  },
  tabs: {
    'the active tab': {
      vue3: ['update:modelValue', 'change'], vue2: ['update:modelValue', 'change'], react: ['onChange'],
    },
  },
  menu: {
    'the selected item': {
      vue3: ['select'], vue2: ['select'], react: ['onSelect'],
    },
  },
  form: {
    submit: { vue3: ['submit'], vue2: ['submit'], react: ['onSubmit'] },
  },
  dialog: {
    'the visibility': {
      vue3: ['update:visible'], vue2: ['update:visible'], react: ['visible', 'onVisibleChange'],
    },
    close: { vue3: ['close'], vue2: ['close'], react: ['onClose'] },
  },
  message: {
    close: { vue3: ['close'], vue2: ['close'], react: ['onClose'] },
  },
  notification: {
    close: { vue3: ['close'], vue2: ['close'], react: ['onClose'] },
  },
  'confirm-box': {
    'the visibility': {
      vue3: ['update:show'], vue2: ['update:show'], react: ['show', 'onShowChange'],
    },
    'the confirm callback': {
      vue3: ['onConfirm'], vue2: ['onConfirm'], react: ['onConfirm'],
    },
    'the cancel callback': {
      vue3: ['onCancel'], vue2: ['onCancel'], react: ['onCancel'],
    },
  },
};

/**
 * Brings a name that the source declares into the same vocabulary as the
 * specification: `onPageSizeChange` becomes `onPageSizeChange`, and
 * `update:pageSize` stays as it is.
 */
const readComponent = (pkg, component) => {
  const dir = join(pkg.dir, component);
  if (!existsSync(dir)) return null;
  let src = '';
  for (const file of readdirSync(dir)) {
    if (file.endsWith(pkg.ext) || file.endsWith('.ts')) {
      src += readFileSync(join(dir, file), 'utf8') + '\n';
    }
  }
  return src;
};

/** Everything a package's source declares for a component. */
const declared = (src, key) => {
  if (!src) return null;
  const names = new Set();

  if (key === 'react') {
    // The `onXxx` props, and the props of the component itself. A React
    // component is often controlled through a plain prop — `visible`,
    // `show` — rather than through an event, so those count too.
    for (const m of src.matchAll(/\bon([A-Z]\w*)\??\s*:/g)) names.add(`on${m[1]}`);
    for (const m of src.matchAll(/^\s{2}([a-z]\w*)\??\s*:/gm)) names.add(m[1]);
  } else {
    // `$emit('name')`, the `defineEmits` declarations and the `emits` option.
    for (const m of src.matchAll(/\$emit\(\s*'([^']+)'/g)) names.add(m[1]);
    for (const m of src.matchAll(/\(\s*e\s*:\s*'([^']+)'/g)) names.add(m[1]);
    for (const m of src.matchAll(/emits\s*:\s*\[([^\]]*)\]/g)) {
      for (const x of m[1].matchAll(/'([^']+)'/g)) names.add(x[1]);
    }
    // The props, so that a callback passed as a prop counts too.
    for (const m of src.matchAll(/\bon([A-Z]\w*)\??\s*:/g)) names.add(`on${m[1]}`);
  }

  return names;
};

let failures = 0;
const report = [];

for (const [component, spec] of Object.entries(SPEC)) {
  const dirName = component.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);
  const sets = {};

  for (const pkg of PACKAGES) {
    sets[pkg.key] = declared(readComponent(pkg, dirName), pkg.key);
  }

  const missing = [];
  for (const [label, aliases] of Object.entries(spec)) {
    const absent = PACKAGES.filter((pkg) => {
      const names = sets[pkg.key];
      if (!names) return true;
      const alternatives = aliases[pkg.key];
      return !alternatives.some((a) => names.has(a));
    });
    if (absent.length && absent.length < PACKAGES.length) {
      missing.push(`${label} — 缺: ${absent.map((p) => p.key).join(', ')}`);
    }
  }

  if (missing.length) {
    failures++;
    report.push(`  ⚠ ${component.padEnd(13)} ${missing.join('; ')}`);
  } else {
    report.push(`  ✅ ${component.padEnd(13)} 三端一致`);
  }
}

/**
 * Checks that no package offers an API the others do not, or keeps a value
 * the specification retired.
 */
const FORBIDDEN = [
  {
    what: "the button's size",
    advice: "size 不应包含 'medium' —— 样式表与 token 用的都是 'middle'",
    rules: [
      { key: 'react', component: 'button', patterns: [/'medium'/] },
      { key: 'vue2', component: 'button', patterns: [/'medium'/] },
    ],
  },
  {
    what: 'the confirm box callbacks',
    advice: 'Vue 2 的 confirm-box 不应再额外 emit confirm / cancel',
    rules: [{ key: 'vue2', component: 'confirm-box', patterns: [/\$emit\(\s*'confirm'/, /\$emit\(\s*'cancel'/] }],
  },
];

for (const rule of FORBIDDEN) {
  const found = [];
  for (const { key, component, patterns } of rule.rules) {
    const pkg = PACKAGES.find((p) => p.key === key);
    const src = readComponent(pkg, component);
    if (!src) continue;
    const hits = patterns.filter((p) => p.test(src));
    if (hits.length) found.push(`${key} (${hits.length} 处)`);
  }
  if (found.length) {
    failures++;
    report.push(`  ⚠ ${rule.what.padEnd(13)} ${rule.advice} —— 发现于 ${found.join(', ')}`);
  }
}

console.log('跨端 API 一致性检查\n');
for (const line of report) console.log(line);
console.log('');

if (failures) {
  console.error(`${failures} 项存在跨端分歧。详见 docs/guide/api-consistency.md`);
  process.exit(1);
}
console.log('所有被检查的组件三端一致');
