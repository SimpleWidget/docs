#!/usr/bin/env node
/**
 * Verifies that a packed library can actually be consumed.
 *
 * Packs the package, installs the tarball into a throwaway project together
 * with its peer dependencies, imports it and checks that every component is
 * exported and that the stylesheet's asset references resolve.
 *
 * This is the check that catches the things a build script cannot: a broken
 * exports map, a missing font file, a component that was never exported.
 *
 * Usage:
 *   node scripts/smoke-test-package.mjs <path-to-package-dir> [framework]
 *
 *   framework: react | vue3 | vue2   (default: inferred from the directory)
 */
import { execFileSync } from 'node:child_process';
import { mkdtempSync, existsSync, readFileSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { basename, dirname, resolve, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const target = process.argv[2] || '.';

/**
 * `all` smoke tests the three framework packages in turn.
 */
if (target === 'all') {
  const root = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..');
  const packages = [
    ['SimpleWidget_for_vue3', 'vue3'],
    ['SimpleWidget_for_vue2', 'vue2'],
    ['SimpleWidget_for_React', 'react'],
  ];
  let failed = false;
  for (const [name, framework] of packages) {
    const dir = resolve(root, name);
    if (!existsSync(dir)) {
      console.log(`Skipping ${name} — not found at ${dir}\n`);
      continue;
    }
    try {
      execFileSync(process.execPath, [fileURLToPath(import.meta.url), dir, framework], {
        stdio: 'inherit',
      });
    } catch {
      failed = true;
    }
  }
  process.exit(failed ? 1 : 0);
}

const pkgDir = resolve(target);
const framework = process.argv[3] || (basename(pkgDir).toLowerCase().includes('react') ? 'react' : 'vue3');

const pkg = JSON.parse(readFileSync(join(pkgDir, 'package.json'), 'utf8'));

const EXPECTED = [
  'SLayout', 'SBox', 'SSpace', 'SDivider', 'SButton', 'SIcon',
  'SLink', 'STag', 'SBadge', 'SAvatar', 'SEmpty', 'SSkeleton',
  'SCard', 'SAlert', 'SProgress', 'SForm', 'SFormItem', 'SInput',
  'STextarea', 'SInputNumber', 'SCheckbox', 'SCheckboxGroup', 'SRadio', 'SRadioGroup',
  'SSwitch', 'SSelect', 'SOption', 'SSlider', 'SDatePicker', 'SCalendar',
  'SUpload', 'SCountDown', 'SMenu', 'SMenuItem', 'SBreadcrumb', 'SBreadcrumbItem',
  'STabs', 'STabsItem', 'SSteps', 'SStepsItem', 'SDropdown', 'SDropdownItem',
  'SPagination', 'STable', 'STree', 'STreeNode', 'SDialog', 'SConfirmBox',
  'SMessage', 'SNotification', 'SLoading', 'STooltip', 'SRipple', 'SWatermark',
  'SImage', 'SImagePreview', 'SInfiniteScrolling', 'SBackTop',
];

const run = (cmd, args, opts = {}) =>
  execFileSync(cmd, args, { encoding: 'utf8', stdio: 'pipe', ...opts });

const work = mkdtempSync(join(tmpdir(), 'sw-smoke-'));
let failed = false;

try {
  console.log(`Smoke testing ${pkg.name} (${framework})\n`);

  // 1. pack
  const packOut = run('npm', ['pack', '--pack-destination', work], { cwd: pkgDir });
  const tarball = packOut.trim().split('\n').pop();
  console.log(`  packed    ${tarball}`);

  // 2. install into a throwaway project
  writeFileSync(join(work, 'package.json'), JSON.stringify({ name: 'consumer', version: '1.0.0', type: 'module' }));
  const peers = Object.entries(pkg.peerDependencies || {});

  /**
   * Picks a version that satisfies the peer range. An open-ended range such
   * as ">=17.0.0" takes the latest release; a bounded range such as
   * "^2.6.14 || ^2.7.0" takes the major version it names — installing the
   * latest `vue` would pull in Vue 3 and fail to satisfy a Vue 2 package.
   */
  const peerSpecifier = (name, range) => {
    if (/^\s*>=/.test(range) || !/\d+\.\d+/.test(range)) return `${name}@latest`;
    const major = range.match(/(\d+)\./)[1];
    return `${name}@${major}`;
  };

  const installArgs = ['install', join(work, tarball), ...peers.map(([n, r]) => peerSpecifier(n, r))];
  run('npm', installArgs, { cwd: work, stdio: 'pipe' });
  console.log(`  installed with peers: ${peers.map(([n, r]) => `${n}@${r}`).join(', ') || '(none)'}`);

  // 3. import and check the exports
  const installed = join(work, 'node_modules', pkg.name);
  const script = framework === 'react'
    ? `
      import * as lib from '${pkg.name}';
      const names = Object.keys(lib);
      const missing = ${JSON.stringify(EXPECTED)}.filter((n) => !lib[n]);
      console.log(JSON.stringify({ count: names.length, missing }));
    `
    : `
      import * as lib from '${pkg.name}';
      const names = Object.keys(lib);
      const missing = ${JSON.stringify(EXPECTED)}.filter((n) => !lib[n]);
      console.log(JSON.stringify({ count: names.length, missing }));
    `;

  writeFileSync(join(work, 'check.mjs'), script);
  const out = run('node', ['check.mjs'], { cwd: work });
  const result = JSON.parse(out.trim().split('\n').pop());

  console.log(`  exports   ${result.count}`);
  if (result.missing.length) {
    failed = true;
    console.error(`  FAIL      missing exports: ${result.missing.join(', ')}`);
  } else {
    console.log(`  ok        all ${EXPECTED.length} components are exported`);
  }

  // 4. the stylesheet's asset references must resolve
  const cssPath = join(installed, 'dist/style.css');
  if (!existsSync(cssPath)) {
    failed = true;
    console.error('  FAIL      dist/style.css is missing from the package');
  } else {
    const css = readFileSync(cssPath, 'utf8');
    // The url may be quoted — url("assets/x.woff") — so the quotes are part
    // of the syntax, not the reference.
    const refs = [...css.matchAll(/url\(\s*['"]?([^)'"]+)['"]?\s*\)/g)]
      .map((m) => m[1].trim())
      .filter((u) => u && !u.startsWith('data:') && !u.startsWith('#'));
    let missingAssets = 0;
    for (const ref of refs) {
      const asset = resolve(join(installed, 'dist'), ref.replace(/^\.\//, ''));
      if (!existsSync(asset)) {
        failed = true;
        missingAssets++;
        console.error(`  FAIL      stylesheet references a missing asset: ${ref}`);
      }
    }
    if (!missingAssets) {
      console.log(`  ok        ${refs.length} stylesheet asset reference(s) resolve`);
    }
  }

  // 5. the type declarations must be there
  //
  // The types can sit at the top of the exports map, or inside the
  // `import` and `require` conditions — the second form is what a package
  // with a separate CommonJS build uses.
  const entry = pkg.exports?.['.'];
  const typePaths = [];
  if (entry?.types) typePaths.push(entry.types);
  for (const condition of ['import', 'require']) {
    const value = entry?.[condition];
    if (typeof value === 'string') continue;
    if (value?.types) typePaths.push(value.types);
  }
  if (pkg.types && !typePaths.includes(pkg.types)) typePaths.push(pkg.types);

  if (!typePaths.length) {
    failed = true;
    console.error('  FAIL      the package does not declare its type declarations');
  } else {
    const missing = typePaths.filter((p) => !existsSync(join(installed, p)));
    if (missing.length) {
      failed = true;
      console.error(`  FAIL      the type entry point is missing: ${missing.join(', ')}`);
    } else {
      console.log(`  ok        type declarations are present (${typePaths.join(', ')})`);
    }
  }
} finally {
  rmSync(work, { recursive: true, force: true });
}

console.log('');
if (failed) {
  console.error('Smoke test FAILED');
  process.exit(1);
}
console.log('Smoke test passed');
