import { createHash } from 'node:crypto';
import { existsSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const REPO = 'caya8205-2/Azr';
const OUT = 'updates.json';

function workspaceVersion() {
  const text = readFileSync('Cargo.toml', 'utf-8');
  const match = text.match(/^version = "([^"]+)"/m);
  return match ? match[1].trim() : '';
}

function readdirSafe(dir) {
  try {
    return readdirSync(dir);
  } catch {
    return [];
  }
}

function fail(message) {
  console.error(`Error: ${message}`);
  process.exit(1);
}

const version = (process.argv[2] || workspaceVersion()).replace(/^v/, '').trim();
if (!/^\d+\.\d+\.\d+$/.test(version)) {
  fail(`could not resolve a stable version (got "${version}")`);
}

const tag = `v${version}`;
const releaseBase = `https://github.com/${REPO}/releases/download/${tag}`;
const required = [
  'Azr-Setup-Windows11-x64.exe',
  'Azr-Setup-Windows10-x64.exe',
  'Azr-Windows-x64-Portable.zip',
];

// Explicit directory (third argument) wins over scanning, so a stale build from an
// earlier version in dist/ can never be picked up.
const explicitDir = process.argv[3];
const roots = explicitDir ? [explicitDir] : ['dist'];
const assets = [];

for (const name of required) {
  let found = null;
  for (const root of roots) {
    if (!existsSync(root)) continue;
    const stack = [root];
    while (stack.length > 0 && !found) {
      const dir = stack.pop();
      for (const entry of readdirSafe(dir)) {
        const path = join(dir, entry);
        const stat = statSync(path);
        if (stat.isDirectory()) {
          stack.push(path);
        } else if (entry === name) {
          found = path;
        }
      }
    }
    if (found) break;
  }
  if (!found) fail(`missing release asset ${name} under ${roots.join(', ')}`);
  const bytes = readFileSync(found);
  assets.push({
    name,
    size: bytes.length,
    sha256: createHash('sha256').update(bytes).digest('hex'),
    url: `${releaseBase}/${name}`,
  });
  console.log(`${name}: ${bytes.length} bytes`);
}

const manifest = {
  version,
  tag,
  published_at: new Date().toISOString(),
  notes_url: `https://github.com/${REPO}/releases/tag/${tag}`,
  assets,
};

writeFileSync(OUT, `${JSON.stringify(manifest, null, 2)}\n`, 'utf-8');
console.log(`Wrote ${OUT} for ${tag}`);
