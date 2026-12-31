#!/usr/bin/env node
/**
 * Opens a pull request against a GitHub repository.
 *
 * Authentication comes from the git credential helper (osxkeychain) — the same
 * credential that lets `git push` work. No gh CLI required.
 *
 * Usage:
 *   node scripts/open-pr.mjs --repo SimpleWidget/SimpleWidget_for_React \
 *     --branch feat/phase-1-react --base main \
 *     --title "..." --body-file /tmp/pr-body.md
 *
 *   node scripts/open-pr.mjs --repo ... --branch ... --base main \
 *     --title "..." --body "single line body"
 */
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

function arg(name, fallback) {
  const i = process.argv.indexOf(`--${name}`);
  if (i === -1) return fallback;
  const next = process.argv[i + 1];
  if (!next || next.startsWith('--')) return fallback;
  return next;
}

const repo = arg('repo');
const branch = arg('branch');
const base = arg('base', 'main');
const title = arg('title');
const bodyFile = arg('body-file');
const bodyArg = arg('body');
const draft = process.argv.includes('--draft');

if (!repo || !branch || !title) {
  console.error('usage: open-pr.mjs --repo org/name --branch <branch> [--base main] --title "..." [--body-file f | --body "..."] [--draft]');
  process.exit(1);
}

const body = bodyFile ? readFileSync(bodyFile, 'utf8') : bodyArg || '';

/* ---------------------------------------------------------------- *
 * token from the git credential helper
 * ---------------------------------------------------------------- */
function githubToken() {
  const out = execFileSync('git', ['credential', 'fill'], {
    input: 'protocol=https\nhost=github.com\n\n',
    encoding: 'utf8',
  });
  const line = out.split('\n').find((l) => l.startsWith('password='));
  if (!line) throw new Error('no GitHub credential found in the git credential helper');
  return line.slice('password='.length).trim();
}

const token = githubToken();
const headers = {
  Authorization: `Bearer ${token}`,
  Accept: 'application/vnd.github+json',
  'X-GitHub-Api-Version': '2022-11-28',
  'Content-Type': 'application/json',
  'User-Agent': 'simplewidget-pr-bot',
};

async function api(path, init = {}) {
  const res = await fetch(`https://api.github.com${path}`, {
    ...init,
    headers: { ...headers, ...(init.headers || {}) },
  });
  const text = await res.text();
  let json;
  try {
    json = JSON.parse(text);
  } catch {
    json = { raw: text };
  }
  if (!res.ok) {
    throw new Error(`${init.method || 'GET'} ${path} -> ${res.status}\n${JSON.stringify(json, null, 2)}`);
  }
  return json;
}

const main = async () => {
  // Is there already a PR for this branch?
  const existing = await api(`/repos/${repo}/pulls?head=${repo.split('/')[0]}:${branch}&state=open`);
  if (Array.isArray(existing) && existing.length > 0) {
    console.log(`PR already exists: ${existing[0].html_url}`);
    return;
  }

  const pr = await api(`/repos/${repo}/pulls`, {
    method: 'POST',
    body: JSON.stringify({
      title,
      head: branch,
      base,
      body,
      draft,
    }),
  });

  console.log(`Opened PR #${pr.number}: ${pr.html_url}`);
};

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
