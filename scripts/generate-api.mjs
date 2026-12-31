#!/usr/bin/env node
/**
 * Generates the API tables for every component page from the framework
 * sources, so the documentation cannot drift away from the implementation.
 *
 *   docs/components/<name>.md   <- the generated block is injected between
 *                                  <!-- api:start --> and <!-- api:end -->
 *
 * Usage:
 *   node scripts/generate-api.mjs            # rewrite the blocks
 *   node scripts/generate-api.mjs --check    # fail if any block is stale
 *
 * The framework repositories are siblings of the docs repository by default;
 * override with SIMPLEWIDGET_ROOT.
 */
import { readFileSync, writeFileSync, existsSync, readdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const docsRoot = resolve(here, '..');
const workspace = process.env.SIMPLEWIDGET_ROOT
  ? resolve(process.env.SIMPLEWIDGET_ROOT)
  : resolve(docsRoot, '..');

const FRAMEWORKS = [
  {
    key: 'vue3',
    label: 'Vue 3',
    componentDir: (name) => resolve(workspace, `SimpleWidget_for_vue3/packages/base/${name}/${name}.vue`),
  },
  {
    key: 'vue2',
    label: 'Vue 2',
    componentDir: (name) => resolve(workspace, `SimpleWidget_for_vue2/packages/base/${name}/${name}.vue`),
  },
  {
    key: 'react',
    label: 'React',
    componentDir: (name) => resolve(workspace, `SimpleWidget_for_React/src/components/base/${name}/${name}.tsx`),
    contextDir: (name) => resolve(workspace, `SimpleWidget_for_React/src/components/base/${name}/${name}-context.tsx`),
  },
];

const START = '<!-- api:start -->';
const END = '<!-- api:end -->';

const check = process.argv.includes('--check');
let stale = 0;
let skipped = 0;

/* ------------------------------------------------------------------ *
 * helpers
 * ------------------------------------------------------------------ */

/** Strips comments so they cannot confuse the parsers. */
function stripNoise(src) {
  return src.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:])\/\/[^\n]*/g, '$1');
}

/**
 * Reads a balanced `{ ... }` block starting at the first `{` after `index`.
 * Only braces are counted — angle brackets are left alone because `=>` is
 * far more common than generics in this code.
 */
function balanced(src, index) {
  const start = src.indexOf('{', index);
  if (start === -1) return null;
  let depth = 0;
  for (let i = start; i < src.length; i++) {
    if (src[i] === '{') depth++;
    else if (src[i] === '}') {
      depth--;
      if (depth === 0) return src.slice(start + 1, i);
    }
  }
  return null;
}

/**
 * Splits on commas that are not nested inside braces, brackets or
 * parentheses. Angle brackets are deliberately not counted, so `=>` does not
 * throw the depth off.
 */
function splitTopLevel(body) {
  const entries = [];
  let depth = 0;
  let current = '';
  for (const ch of body) {
    if ('{[('.includes(ch)) depth++;
    else if ('}])'.includes(ch)) depth--;
    if (ch === ',' && depth === 0) {
      entries.push(current);
      current = '';
    } else current += ch;
  }
  if (current.trim()) entries.push(current);
  return entries;
}

/** Splits an object body into key/value pairs, keeping commas inside
 *  brackets and parens as part of the value. */
function objectEntries(body) {
  return splitTopLevel(body)
    .map((entry) => {
      const idx = entry.indexOf(':');
      if (idx === -1) return null;
      return {
        key: entry.slice(0, idx).trim(),
        value: entry.slice(idx + 1).trim().replace(/,$/, ''),
      };
    })
    .filter(Boolean);
}

const typeToText = (t) => t.replace(/\s+/g, ' ').replace(/\s*\|\s*/g, ' \\| ').trim();

/** Resolves `type Foo = ...` aliases used in the prop types. */
function resolveAliases(types, aliases) {
  return types.map((t) => {
    const name = t.trim();
    if (aliases[name]) return typeToText(aliases[name]);
    return typeToText(t);
  });
}

/* ------------------------------------------------------------------ *
 * Vue 3
 * ------------------------------------------------------------------ */
function parseVue3(src) {
  const props = [];
  const events = [];

  // type Alias = 'a' | 'b';
  const aliases = {};
  for (const m of src.matchAll(/\btype\s+(\w+)\s*=\s*([^;]+);/g)) {
    aliases[m[1]] = m[2].trim();
  }

  const iface = /export\s+interface\s+\w*Props\s*\{/.exec(src);
  if (iface) {
    const body = balanced(src, iface.index) || '';
    for (const line of body.split('\n')) {
      const m = /^\s*(\w+)(\?)?\s*:\s*(.+?);?\s*$/.exec(line);
      if (m && !m[1].startsWith('/')) {
        props.push({
          name: m[1],
          type: m[3].replace(/;$/, ''),
          required: !m[2],
        });
      }
    }
  } else {
    // Some components declare the props inline: defineProps<{ name: string }>()
    const inline = /defineProps\s*<\s*\{/.exec(src);
    if (inline) {
      const body = balanced(src, inline.index) || '';
      for (const line of body.split('\n')) {
        const m = /^\s*(\w+)(\?)?\s*:\s*(.+?);?\s*$/.exec(line);
        if (m && !m[1].startsWith('/')) {
          props.push({
            name: m[1],
            type: m[3].replace(/;$/, ''),
            required: !m[2],
          });
        }
      }
    }
  }

  // withDefaults(defineProps<X>(), { ... })
  const wd = /withDefaults\s*\(\s*defineProps/.exec(src);
  if (wd) {
    const paren = src.indexOf('(', wd.index);
    let depth = 0;
    let end = -1;
    for (let i = paren; i < src.length; i++) {
      if (src[i] === '(') depth++;
      else if (src[i] === ')') {
        depth--;
        if (depth === 0) { end = i; break; }
      }
    }
    if (end > -1) {
      const call = src.slice(paren, end + 1);
      const braceIdx = call.indexOf('{', call.lastIndexOf('defineProps'));
      const defaults = braceIdx > -1 ? balanced(call, braceIdx) : null;
      if (defaults) {
        for (const entry of splitTopLevel(defaults)) {
          const m = /^\s*(\w+)\s*:\s*([\s\S]+)$/.exec(entry);
          if (!m) continue;
          const value = m[2].trim().replace(/,$/, '');
          const existing = props.find((p) => p.name === m[1]);
          if (existing) existing.default = value;
          else props.push({ name: m[1], type: '-', default: value, required: false });
        }
      }
    }
  }

  // defineEmits<{ (e: 'name', ...): void; ... }>()
  const em = /defineEmits\s*</.exec(src);
  if (em) {
    const body = balanced(src, em.index);
    if (body) {
      for (const m of body.matchAll(/\(\s*e\s*:\s*'([^']+)'\s*,?\s*([^)]*)\)/g)) {
        events.push({ name: m[1], payload: m[2].trim().replace(/^,\s*/, '') });
      }
    }
  }

  for (const p of props) p.type = resolveAliases([p.type], aliases)[0];

  return { props, events };
}

/* ------------------------------------------------------------------ *
 * Vue 2
 * ------------------------------------------------------------------ */
function parseVue2(src) {
  const props = [];
  const events = [];

  const pm = /\n\s*props\s*:\s*\{/.exec(src);
  if (pm) {
    const body = balanced(src, pm.index + pm[0].lastIndexOf('{'));
    if (body) {
      for (const entry of splitTopLevel(body)) {
        const name = /^\s*(\w+)\s*:/.exec(entry);
        if (!name) continue;

        // The value is either an inline type (`value: String`) or an options
        // object (`value: { type: String, default: 'x' }`).
        const options = balanced(entry, entry.indexOf(':') + 1);
        let type = '-';
        let def;
        let required = false;

        if (options) {
          const fields = objectEntries(options);
          const t = fields.find((f) => f.key === 'type');
          if (t) type = typeToText(t.value);
          const d = fields.find((f) => f.key === 'default');
          if (d) def = d.value;
          required = fields.some((f) => f.key === 'required' && /true/.test(f.value));
        } else {
          const t = /:\s*([^\n}]+)/.exec(entry);
          if (t) type = typeToText(t[1].trim());
        }

        const prop = { name: name[1], type, required };
        if (def !== undefined) prop.default = def;
        props.push(prop);
      }
    }
  }

  for (const m of src.matchAll(/\$emit\s*\(\s*'([^']+)'\s*(?:,\s*([^)]*))?/g)) {
    const payload = (m[2] || '').trim();
    const existing = events.find((e) => e.name === m[1]);
    if (existing) {
      if (!existing.payload && payload) existing.payload = payload;
    } else {
      events.push({ name: m[1], payload });
    }
  }

  return { props, events };
}

/* ------------------------------------------------------------------ *
 * React
 * ------------------------------------------------------------------ */
function parseReact(src, name) {
  const props = [];
  const events = [];

  // The props interface may live in the component file or in a sibling
  // "-context" file.
  let ifaceSrc = src;
  if (!/export\s+interface\s+\w*Props\s*\{/.test(src)) {
    const ctx = FRAMEWORKS.find((f) => f.key === 'react').contextDir(name);
    if (existsSync(ctx)) ifaceSrc = readFileSync(ctx, 'utf8');
  }

  const ifm = /export\s+interface\s+\w*Props\s*\{/.exec(ifaceSrc);
  if (ifm) {
    const body = balanced(ifaceSrc, ifm.index) || '';
    for (const line of body.split('\n')) {
      const m = /^\s*(\w+)(\?)?\s*:\s*(.+?);?\s*$/.exec(line);
      if (m && !m[1].startsWith('/')) {
        props.push({ name: m[1], type: m[3].replace(/;$/, ''), required: !m[2] });
      }
    }
  }

  // defaults come from the destructured parameter list
  const fc = /React\.FC\s*<[^>]*>\s*=\s*\(\s*\{/.exec(src) || /React\.FC\s*=\s*\(\s*\{/.exec(src);
  if (fc) {
    const body = balanced(src, fc.index);
    if (body) {
      for (const entry of splitTopLevel(body)) {
        const m = /^\s*(\w+)\s*=\s*([\s\S]+)$/.exec(entry);
        if (!m) continue;
        const existing = props.find((p) => p.name === m[1]);
        const value = m[2].trim();
        if (existing) existing.default = value;
        else props.push({ name: m[1], type: '-', default: value, required: false });
      }
    }
  }

  for (const p of props) {
    if (/^on[A-Z]/.test(p.name)) events.push({ name: p.name, payload: p.type });
  }

  return { props, events };
}

/* ------------------------------------------------------------------ *
 * rendering
 * ------------------------------------------------------------------ */
function renderTable(rows, columns) {
  if (!rows.length) return '_None._\n';
  const head = `| ${columns.map((c) => c.label).join(' | ')} |`;
  const sep = `| ${columns.map(() => '---').join(' | ')} |`;
  const body = rows
    .map((r) => `| ${columns.map((c) => (r[c.key] ?? '-').toString().replace(/\|/g, '\\|')).join(' | ')} |`)
    .join('\n');
  return `${head}\n${sep}\n${body}\n`;
}

function renderComponent(parsed) {
  const parts = [];

  for (const fw of FRAMEWORKS) {
    const data = parsed[fw.key];
    if (!data || (!data.props.length && !data.events.length)) continue;

    parts.push(`### ${fw.label}\n`);

    const propRows = data.props.map((p) => ({
      name: `\`${p.name}\``,
      type: p.type && p.type !== '-' ? `\`${p.type}\`` : '-',
      default: p.default ? `\`${p.default}\`` : '-',
      required: p.required ? 'yes' : '',
    }));

    parts.push('**Props**\n');
    parts.push(
      renderTable(propRows, [
        { key: 'name', label: 'Name' },
        { key: 'type', label: 'Type' },
        { key: 'default', label: 'Default' },
        { key: 'required', label: 'Required' },
      ]),
    );

    if (data.events.length) {
      const eventRows = data.events.map((e) => ({
        name: `\`${e.name}\``,
        payload: e.payload ? `\`${e.payload}\`` : '-',
      }));
      parts.push('**Events**\n');
      parts.push(
        renderTable(eventRows, [
          { key: 'name', label: 'Name' },
          { key: 'payload', label: 'Payload' },
        ]),
      );
    }
  }

  if (!parts.length) return '_No API could be extracted for this component._\n';
  return parts.join('\n');
}

/**
 * Rewrites the hand-written props table so that it matches the source.
 *
 * The table is where the descriptions live — they cannot be derived from
 * the code — but the list of props and their types had drifted: pages
 * documented props that no longer exist, and omitted props that did.
 *
 * The descriptions are preserved. A prop that has disappeared is dropped, a
 * prop that has appeared is added with an empty description for someone to
 * fill in.
 */
function syncPropsTable(body, source) {
  const heading = body.indexOf('## Props');
  if (heading === -1) return null;

  const rest = body.slice(heading);
  const nextHeading = rest.indexOf('\n## ');
  const tableEnd = nextHeading === -1 ? rest.length : nextHeading;
  const table = rest.slice(0, tableEnd);

  // The descriptions that are already written.
  const descriptions = new Map();
  for (const row of table.split('\n')) {
    const cells = row.split('|').map((c) => c.trim());
    // | name | description | type | default |  ->  ['', name, description, ...]
    if (cells.length < 3) continue;
    const name = cells[1];
    if (!name || name === 'Name' || name.startsWith('-')) continue;
    descriptions.set(name.replace(/`/g, ''), cells[2]);
  }

  const rows = source.map((p) => ({
    name: `\`${p.name}\``,
    description: descriptions.get(p.name) || '',
    type: p.type && p.type !== '-' ? `\`${p.type}\`` : '-',
    default: p.default ? `\`${p.default}\`` : '-',
  }));

  const rendered = renderTable(rows, [
    { key: 'name', label: 'Name' },
    { key: 'description', label: 'Description' },
    { key: 'type', label: 'Type' },
    { key: 'default', label: 'Default' },
  ]);

  const replacement = `## Props\n\n${rendered}`;
  return {
    next: body.slice(0, heading) + replacement + rest.slice(tableEnd),
    added: rows.filter((r) => !descriptions.has(r.name.replace(/`/g, ''))).map((r) => r.name),
    removed: [...descriptions.keys()].filter((k) => !source.some((p) => p.name === k)),
  };
}

/* ------------------------------------------------------------------ *
 * main
 * ------------------------------------------------------------------ */
const names = [];
{
  const base = resolve(workspace, 'SimpleWidget_for_vue3/packages/base');
  if (existsSync(base)) {
    for (const entry of readdirSync(base)) {
      if (existsSync(resolve(base, entry, `${entry}.vue`))) names.push(entry);
    }
  }
}

const needsDescription = [];
const removedProps = [];

console.log(`Generating API tables for ${names.length} components\n`);

for (const name of names) {
  const parsed = {};

  for (const fw of FRAMEWORKS) {
    const file = fw.componentDir(name);
    if (!existsSync(file)) continue;
    const src = stripNoise(readFileSync(file, 'utf8'));
    if (fw.key === 'vue3') parsed[fw.key] = parseVue3(src);
    else if (fw.key === 'vue2') parsed[fw.key] = parseVue2(src);
    else parsed[fw.key] = parseReact(src, name);
  }

  const inner = renderComponent(parsed);
  const page = resolve(docsRoot, `components/${name}.md`);
  if (!existsSync(page)) {
    skipped++;
    continue;
  }

  const current = readFileSync(page, 'utf8');
  let next;
  if (current.includes(START) && current.includes(END)) {
    // Rebuild the block in place. The surrounding text is normalised so that
    // running the generator twice produces the same file.
    const before = current.slice(0, current.indexOf(START)).trimEnd();
    const after = current.slice(current.indexOf(END) + END.length).trim();
    next = after
      ? `${before}\n\n${START}\n\n${inner}\n${END}\n\n${after}\n`
      : `${before}\n\n${START}\n\n${inner}\n${END}\n`;
  } else {
    next = `${current.trimEnd()}\n\n## API\n\n${START}\n\n${inner}\n${END}\n`;
  }

  // Bring the hand-written props table in line with the source as well.
  if (parsed.vue3 && parsed.vue3.props.length) {
    // The sync runs on the text with the new API block, so that it does
    // not throw the block away again.
    const synced = syncPropsTable(next, parsed.vue3.props);
    if (synced) {
      if (synced.added.length) {
        needsDescription.push(
          ...synced.added.map((n) => `${name}: ${n.replace(/`/g, '')}`)
        );
      }
      if (synced.removed.length) {
        removedProps.push(
          ...synced.removed.map((n) => `${name}: ${n}`)
        );
      }
      next = synced.next;
    }
  }

  if (next === current) continue;

  if (check) {
    console.log(`  STALE    components/${name}.md`);
    stale++;
  } else {
    writeFileSync(page, next, 'utf8');
    console.log(`  written  components/${name}.md`);
  }
}

if (removedProps.length) {
  console.log('\nProps that were documented but do not exist in the source (removed):');
  for (const line of removedProps) console.log(`  ${line}`);
}

if (needsDescription.length) {
  console.log('\nProps that exist in the source but have no description yet:');
  for (const line of needsDescription) console.log(`  ${line}`);
}

console.log('');
if (check) {
  if (stale) {
    console.error(`${stale} component page(s) have a stale API block. Run \`node scripts/generate-api.mjs\`.`);
    process.exit(1);
  }
  console.log('All API blocks are up to date.');
} else {
  console.log(`Done.${skipped ? ` ${skipped} component(s) had no doc page.` : ''}`);
}
