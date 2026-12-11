import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { cnot, type State } from '../quantum.ts';

// Consumer stop. Naming it makes this a grouped test, so the audit evidence checker
// attaches it only to this stop, not to every stop that uses quantum.ts.
const consumer = 'transversal-gates';

// Independent bit-map and phase oracle, q0 is the high bit. Use every
// computational-basis input, so equality is an operator equality, not one state.
const n = 6, N = 1 << n;
const bit = (i: number, q: number) => (i >> (n - 1 - q)) & 1;
const flip = (i: number, q: number) => i ^ (1 << (n - 1 - q));
const basis = (i: number): State => Array.from({ length: N }, (_, j) => ({ re: +(i === j), im: 0 }));
const pairMap = (i: number) => { let j = i; for (let q = 0; q < 3; q++) if (bit(i, q)) j = flip(j, q + 3); return j; };
function action(word: string, i: number) {
  let j = i, phase = 0; // i^phase
  for (let q = 0; q < n; q++) {
    const op = word[q];
    if (op === 'Z' || op === 'Y') phase += 2 * bit(i, q);
    if (op === 'Y') phase++;
    if (op === 'X' || op === 'Y') j = flip(j, q);
  }
  return { j, phase: phase % 4 };
}
const phaseValue = [{ re: 1, im: 0 }, { re: 0, im: 1 }, { re: -1, im: 0 }, { re: 0, im: -1 }];
function act(word: string, s: State): State {
  const out = basis(-1);
  for (let i = 0; i < N; i++) {
    const { j, phase } = action(word, i), a = s[i], b = phaseValue[phase];
    out[j] = { re: a.re * b.re - a.im * b.im, im: a.re * b.im + a.im * b.re };
  }
  return out;
}
function actualCnot(s: State): State { for (let q = 0; q < 3; q++) s = cnot(s, q, q + 3, n); return s; }
const wordAt = (q: number, a: string, b: string) => Array.from({ length: n }, (_, j) => j === q ? a : j === q + 3 ? b : 'I').join('');
const normalized = (s: State) => s.map(z => [z.re || 0, z.im || 0]);

test('matched CNOT conjugates all 16 signed pair Paulis within the same matched part, even with clean other parts', () => {
  for (let q = 0; q < 3; q++) for (const a of 'IXYZ') for (const b of 'IXYZ') {
    const w = wordAt(q, a, b);
    // Search all signed pair Pauli actions independently on the full 6-wire space.
    const matches = [];
    for (const x of 'IXYZ') for (const y of 'IXYZ') for (const sign of [0, 2]) {
      const o = wordAt(q, x, y);
      if (Array.from({ length: N }, (_, i) => {
        const v = action(w, pairMap(i)), u = action(o, i);
        return pairMap(v.j) === u.j && v.phase === (u.phase + sign) % 4;
      }).every(Boolean)) matches.push({ o, sign });
    }
    assert.equal(matches.length, 1);
    const [{ o, sign }] = matches;
    if (a === 'X' && b === 'I') assert.equal(o, wordAt(q, 'X', 'X'));
    if (a === 'I' && b === 'Z') assert.equal(o, wordAt(q, 'Z', 'Z'));
    if (a === 'Z' && b === 'I') assert.equal(o, wordAt(q, 'Z', 'I'));
    if (a === 'I' && b === 'X') assert.equal(o, wordAt(q, 'I', 'X'));
    for (let i = 0; i < N; i++) {
      const output = actualCnot(act(w, actualCnot(basis(i))));
      const expected = act(o, basis(i)).map(z => ({ re: z.re * (sign ? -1 : 1), im: z.im * (sign ? -1 : 1) }));
      assert.deepEqual(normalized(output), normalized(expected));
    }
  }
});

test('transversality prose describes per-part support, not nonincrease of every block count', () => {
  const lesson = readFileSync(new URL(`../../content/stops/${consumer}.mdx`, import.meta.url), 'utf8');
  assert.doesNotMatch(lesson, /the number of faults in a block does not grow|no block gains more than one fault per input fault/);
  assert.match(lesson, /clean target block/);
  assert.match(lesson, /at most one affected qubit per block/);
  assert.match(lesson, /distinct matched parts/);
});
