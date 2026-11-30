import test from 'node:test';
import assert from 'node:assert/strict';
import { InputError, defaults, runMathLab } from './math-lab.ts';
import { mathLab, guess, route } from './connectivity.ts';

test('starting grid route and other layouts have exact SWAP counts', () => {
  const start = route('grid', 0, 6);
  assert.equal(start.path.length - 1, 3);
  assert.equal(start.restoreSwaps, 4);
  assert.equal(start.restoreCnots, 13);
  assert.equal(route('heavy-hex', 0, 6).restoreSwaps, 10);
  assert.equal(route('all', 0, 6).restoreSwaps, 0);
  assert.equal(guess.choices[guess.answer], '4');
});

test('all layouts and all distinct endpoints agree with closed-form distances; every returned step is an edge', () => {
  for (const layout of ['grid', 'heavy-hex', 'all'] as const) {
    // Independent distance formula on a rectangular grid, a cycle, or a clique.
    const d = (a: number, b: number) => layout === 'grid'
      ? Math.abs(Math.floor(a / 4) - Math.floor(b / 4)) + Math.abs(a % 4 - b % 4)
      : layout === 'heavy-hex' ? Math.min(Math.abs(a - b), 12 - Math.abs(a - b)) : +(a !== b);
    for (let a = 0; a < 12; a++) for (let b = 0; b < 12; b++) {
      const values = { layout, start: String(a), end: String(b) };
      if (a === b) { assert.throws(() => runMathLab(mathLab, values), InputError); continue; }
      const r = route(layout, a, b);
      assert.equal(r.path[0], a);
      assert.equal(r.path.at(-1), b);
      assert.equal(r.path.length - 1, d(a, b));
      assert.equal(new Set(r.path).size, r.path.length);
      for (let i = 1; i < r.path.length; i++) assert.equal(d(r.path[i - 1], r.path[i]), 1);
      // Move a single state from one end of the path and restore it afterwards.
      assert.equal(r.keepSwaps, d(a, b) - 1);
      assert.equal(r.restoreSwaps, 2 * (d(a, b) - 1));
      assert.equal(r.restoreCnots, 6 * (d(a, b) - 1) + 1);
      const rows = Object.fromEntries(runMathLab(mathLab, values).map(row => [row.label, row.value]));
      assert.equal(rows['Shortest distance (links)'], String(d(a, b)));
      assert.equal(rows['SWAPs (leave new layout)'], String(d(a, b) - 1));
      assert.equal(rows['SWAPs (restore layout)'], String(2 * (d(a, b) - 1)));
      assert.equal(rows['CNOTs (restore layout)'], String(6 * (d(a, b) - 1) + 1));
      // Verify actual placement and one logical CNOT on independent bit data.
      const swaps = r.path.slice(0, -1);
      for (const q of [a, b]) {
        const bits = Array.from({ length: 12 }, (_, i) => +(i === q));
        const flip = (i: number, j: number) => { [bits[i], bits[j]] = [bits[j], bits[i]]; };
        for (let j = 1; j < swaps.length; j++) flip(swaps[j - 1], swaps[j]);
        bits[b] ^= bits[swaps.at(-1)!];
        for (let j = swaps.length - 1; j > 0; j--) flip(swaps[j - 1], swaps[j]);
        assert.deepEqual(bits, Array.from({ length: 12 }, (_, i) => +(i === q || (q === a && i === b))));
      }
    }
  }
});

test('bad settings are rejected rather than silently rerouted', () => {
  const initial = defaults(mathLab);
  for (const key of Object.keys(initial)) {
    for (const value of ['', 'x', '-1', '12', '1.5', 'Infinity']) {
      assert.throws(() => runMathLab(mathLab, { ...initial, [key]: value }), InputError);
    }
    assert.throws(() => runMathLab(mathLab, Object.fromEntries(Object.entries(initial).filter(([name]) => name !== key))), InputError);
  }
  assert.throws(() => route('grid', -1, 2), InputError);
  assert.throws(() => route('grid', 0, 12), InputError);
  assert.throws(() => route('grid', 3, 3), InputError);
});
