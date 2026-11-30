import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';

// Every lesson that uses the shared MathLab must be in its client loader list,
// or the page renders but the lab ignores the reader's input.
test('every MathLab lesson is in the MathLab loader list', () => {
  const tool = readFileSync('src/components/tools/MathLab.astro', 'utf8');
  const list = tool.match(/lib\/sims\/\{([^}]+)\}\.ts/);
  assert.ok(list, 'MathLab loader list not found');
  const loaded = new Set(list[1].split(','));
  const missing = [];
  for (const f of readdirSync('src/content/stops').filter((f) => f.endsWith('.mdx'))) {
    const src = readFileSync('src/content/stops/' + f, 'utf8');
    for (const [, id] of src.matchAll(/<MathLab id="([^"]+)"/g)) if (!loaded.has(id)) missing.push(f + ': ' + id);
  }
  assert.deepEqual(missing, []);
});
