#!/usr/bin/env node
// Generates release notes from the commits between the previous tag and HEAD.
//
//   node scripts/release-notes.mjs                 # version from Cargo.toml, print to stdout
//   node scripts/release-notes.mjs 0.3.1           # explicit version
//   node scripts/release-notes.mjs 0.3.1 --write   # also write RELEASE_NOTES.md
//
// Commits are bucketed by Conventional Commits prefix when present, and by a
// light keyword heuristic otherwise, because this repo writes descriptive
// subject lines rather than strict `type(scope):` prefixes.

import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';

const REPO = 'caya8205-2/Azr';
const OUT = 'RELEASE_NOTES.md';

function git(args) {
  return execFileSync('git', args, { encoding: 'utf8' }).trim();
}

function workspaceVersion() {
  const match = readFileSync('Cargo.toml', 'utf-8').match(/^version = "([^"]+)"/m);
  return match ? match[1].trim() : '';
}

function fail(message) {
  console.error(`Error: ${message}`);
  process.exit(1);
}

function tagsByVersion() {
  return git(['tag', '--list', 'v*', '--sort=-v:refname'])
    .split('\n')
    .filter(Boolean);
}

const args = process.argv.slice(2).filter((a) => a !== '--write');
const write = process.argv.includes('--write');
const version = (args[0] || workspaceVersion()).replace(/^v/, '').trim();
if (!/^\d+\.\d+\.\d+$/.test(version)) {
  fail(`could not resolve a stable version (got "${version}")`);
}

const tag = `v${version}`;
const tags = tagsByVersion();

// Previous published tag, ignoring the one being released.
const previous = tags.find((t) => {
  const v = t.replace(/^v/, '');
  const [a, b, c] = v.split('.').map(Number);
  const [x, y, z] = version.split('.').map(Number);
  return a < x || (a === x && (b < y || (b === y && c < z)));
});

if (!previous) {
  // First release from this tag: there is no range to summarise, so write a
  // minimal note instead of failing. The workflow publishes RELEASE_NOTES.md
  // unconditionally, so the file has to exist.
  const minimal = [
    `## Azr ${version}`,
    '',
    'Initial release of this version.',
    '',
    '### Packages',
    '',
    '- `Azr-Setup-Windows11-x64.exe` for Windows 11 x64 (build 22000 or later).',
    '- `Azr-Setup-Windows10-x64.exe` Windows 10 22H2 x64 compatibility preview.',
    '- `Azr-Windows-x64-Portable.zip` contains both executables, DLLs, fonts, and branding.',
    '- `SHA256SUMS.txt` to verify your download.',
    '',
  ].join('\n');
  if (write) {
    writeFileSync(OUT, minimal, 'utf-8');
    console.error(`Wrote ${OUT} for ${tag} (no previous tag found)`);
    process.exit(0);
  }
  process.stdout.write(minimal);
  process.exit(0);
}

const range = `${previous}..HEAD`;
const commits = git(['log', range, '--no-merges', '--pretty=format:%s|%h'])
  .split('\n')
  .filter(Boolean)
  .map((line) => {
    const [subject, hash] = line.split('|');
    return { subject, hash };
  });

// A release commit only bumps the version; it is not a user-facing change.
const isVersionBump = (s) => /^release \d+\.\d+\.\d+$/i.test(s);

// A revert of a commit made after the previous tag cancels it out entirely, so
// neither the original nor the revert belongs in the notes.
const reverted = new Set();
for (const c of commits) {
  const match = c.subject.match(/^revert "(.+)"$/i);
  if (match) reverted.add(match[1].toLowerCase());
}
const kept = commits.filter(
  (c) =>
    !isVersionBump(c.subject) &&
    !/^revert "/i.test(c.subject) &&
    !reverted.has(c.subject.toLowerCase()),
);

const buckets = [
  {
    title: 'Added',
    test: (s) => /\b(add|new|support|introduce|allow|let|enable)\b/i.test(s),
  },
  {
    title: 'Fixed',
    test: (s) =>
      /\b(fix|correct|repair|restore|revert|clamp|avoid|stop|prevent|keep|bound)\b/i.test(s),
  },
  {
    title: 'Changed',
    test: (s) => /\b(change|update|move|rename|replace|bump|adopt|group|publish|switch)\b/i.test(s),
  },
];

const assigned = [];
for (const bucket of buckets) {
  const items = kept.filter(
    (c) => bucket.test(c.subject) && !assigned.some((a) => a.hash === c.hash),
  );
  assigned.push(...items);
  bucket.items = items;
}
const rest = kept.filter((c) => !assigned.some((a) => a.hash === c.hash));

const lines = [];
lines.push(`## Azr ${version}`, '');
lines.push(
  `Changes since [${previous}](https://github.com/${REPO}/releases/tag/${previous}).`,
  '',
);
lines.push('### Packages', '');
lines.push(
  '- `Azr-Setup-Windows11-x64.exe` for Windows 11 x64 (build 22000 or later).',
  '- `Azr-Setup-Windows10-x64.exe` Windows 10 22H2 x64 compatibility preview.',
  '- `Azr-Windows-x64-Portable.zip` contains both executables, DLLs, fonts, and branding.',
  '- `SHA256SUMS.txt` to verify your download.',
  '',
);

for (const bucket of buckets) {
  if (bucket.items.length === 0) continue;
  lines.push(`### ${bucket.title}`, '');
  for (const c of bucket.items) {
    lines.push(`- ${c.subject} (\`${c.hash}\`)`);
  }
  lines.push('');
}

if (rest.length > 0) {
  lines.push('### Other', '');
  for (const c of rest) lines.push(`- ${c.subject} (\`${c.hash}\`)`);
  lines.push('');
}

if (kept.length === 0) {
  lines.push('No user-facing changes recorded.', '');
}

lines.push(
  'The installers install for the current user in `%LOCALAPPDATA%\\Programs\\Azr` and',
  'bundle the required Visual C++ runtime. Executables are unsigned.',
  '',
);

const notes = lines.join('\n');

if (write) {
  writeFileSync(OUT, notes, 'utf-8');
  console.log(`Wrote ${OUT} for ${tag} (${kept.length} user-facing commits since ${previous})`);
} else {
  process.stdout.write(notes);
  if (!existsSync(OUT)) {
    console.error(`\nHint: pass --write to store this in ${OUT}.`);
  }
}
