// Reproducible build check (#570). Slow (two full builds): run with `npm run test:repro`, not in `npm test`.
// Given one commit, when it is built twice (under different timezones),
// then every file is byte-identical and every page has unique element ids.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdtempSync, readdirSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, relative } from 'node:path';

const root = new URL('..', import.meta.url).pathname;
const work = mkdtempSync(join(tmpdir(), 'repro-'));
const astro = join(root, 'node_modules/astro/bin/astro.mjs');

function build(name, tz) {
  const out = join(work, name);
  execFileSync(process.execPath, [astro, 'build', '--outDir', out], { cwd: root, env: { ...process.env, TZ: tz }, stdio: 'pipe', maxBuffer: 1 << 28 });
  return out;
}
function walk(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)]);
}
const hashes = dir => new Map(walk(dir).map(f => [relative(dir, f), createHash('sha256').update(readFileSync(f)).digest('hex')]));

test('two builds of one commit are byte-identical and ids are unique per page', { timeout: 900000 }, () => {
  try {
    const a = build('a', 'UTC');
    const b = build('b', 'America/Edmonton');
    const ha = hashes(a), hb = hashes(b);
    assert.deepEqual([...hb.keys()].sort(), [...ha.keys()].sort(), 'same file list');
    const diff = [...ha].filter(([k, v]) => hb.get(k) !== v).map(([k]) => k);
    assert.equal(diff.length, 0, `${diff.length} files differ, e.g. ${diff.slice(0, 5).join(', ')}`);
    const dupes = [];
    for (const f of walk(a).filter(f => f.endsWith('.html'))) {
      const seen = new Set();
      for (const m of readFileSync(f, 'utf8').matchAll(/\sid="([^"]+)"/g)) {
        if (seen.has(m[1])) dupes.push(`${relative(a, f)}#${m[1]}`);
        seen.add(m[1]);
      }
    }
    assert.equal(dupes.length, 0, `${dupes.length} duplicate ids, e.g. ${dupes.slice(0, 5).join(', ')}`);
  } finally {
    rmSync(work, { recursive: true, force: true });
  }
});
