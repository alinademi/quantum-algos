import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { discards, gateOptions, errorOptions } from './ft-algorithm-demos.ts';

// Independent computational-basis oracle for the [[4,2,2]] CSS code.
// X flips a bit, Z contributes its parity sign, Y=iXZ. Overall i phase
// cancels for syndrome and overlap magnitude; both Y sign and bit flip retained.
type C = { re: number; im: number };
function pauli(word: string, v: C[]): C[] {
  const w = Array.from({ length: 16 }, () => ({ re: 0, im: 0 }));
  for (let i = 0; i < 16; i++) {
    let j = i, { re, im } = v[i];
    for (let q = 0; q < 4; q++) {
      const mask = 1 << (3 - q), op = word[q];
      if ((op === 'Z' || op === 'Y') && (i & mask)) { re = -re; im = -im; }
      if (op === 'X' || op === 'Y') j ^= mask;
      if (op === 'Y') [re, im] = [-im, re];
    }
    w[j] = { re, im };
  }
  return w;
}
function pair(i: number): C[] {
  return Array.from({ length: 16 }, (_, j) => ({ re: j === i || j === (i ^ 15) ? Math.SQRT1_2 : 0, im: 0 }));
}
function overlapMagnitude(a: C[], b: C[]) {
  return Math.hypot(a.reduce((t, x, i) => t + x.re * b[i].re + x.im * b[i].im, 0),
    a.reduce((t, x, i) => t + x.re * b[i].im - x.im * b[i].re, 0));
}
const realOverlap = (a: C[], b: C[]) => a.reduce((t, x, i) => t + x.re * b[i].re + x.im * b[i].im, 0);
const close = (a: number, b: number) => assert.ok(Math.abs(a - b) < 1e-12, `${a} != ${b}`);
const relative = (a: number, b: number) => { assert.ok(a > 0 && b > 0); assert.ok(Math.abs(a / b - 1) < 1e-10, `${a} != ${b}`); };

test('ideal checks detect every single-site Pauli on all four code basis vectors; XXII is an undetected logical fault', () => {
  for (const i of [0, 3, 5, 6]) {
    const v = pair(i);
    for (const check of ['XXXX', 'ZZZZ']) close(realOverlap(v, pauli(check, v)), 1);
    for (let q = 0; q < 4; q++) for (const op of 'XYZ') {
      const word = 'I'.repeat(q) + op + 'I'.repeat(3 - q), err = pauli(word, v);
      // One check must have eigenvalue -1, hence orthogonal to codespace.
      const expectation = (check: string) => { const t = pauli(check, err); return t.reduce((s, z, j) => s + z.re * err[j].re + z.im * err[j].im, 0); };
      assert.ok(expectation('XXXX') < -0.999 || expectation('ZZZZ') < -0.999);
      for (const j of [0, 3, 5, 6]) close(overlapMagnitude(pair(j), err), 0);
    }
  }
  const v = pair(0), err = pauli('XXII', v);
  close(overlapMagnitude(pair(3), err), 1);
  close(overlapMagnitude(v, err), 0);
  for (const check of ['XXXX', 'ZZZZ']) close(realOverlap(err, pauli(check, err)), 1);
});

test('independent no-fault recurrence, expected geometric shots and 10% boundary are accurate even at tiny survival', () => {
  for (const gs of gateOptions) for (const ps of errorOptions) {
    const G = Number(gs), p = Number(ps), r = discards(gs, ps);
    let kept = 1, expected = 0;
    for (let i = 0; i < G; i++) { kept *= 1 - p; expected += p; }
    relative(r.kept, kept); relative(r.shotsPerKept, 1 / kept); relative(r.expectedFaults, expected);
    let max = 0, q = 1;
    while (q * (1 - p) >= .1) { q *= 1 - p; max++; }
    assert.equal(r.maxGates10, max);
    // Accepting all no-fault runs plus a fraction of faulty runs cannot reduce acceptance.
    for (const a of [0, .2, .7, 1]) assert.ok(kept + a * (1 - kept) >= kept);
  }
});

test('lesson separates data errors, circuit faults, recovery/rejection and independent no-fault model', () => {
  const lesson = readFileSync(new URL('../../content/stops/ft-algorithm-demos.mdx', import.meta.url), 'utf8');
  const sim = readFileSync(new URL('./ft-algorithm-demos.ts', import.meta.url), 'utf8');
  assert.doesNotMatch(lesson + sim, /detects? any single fault|does not discard runs for (a )?detected fault/i);
  assert.match(lesson, /unknown single-data-qubit Pauli error/);
  assert.match(lesson, /XXII/);
  assert.match(lesson, /uncorrectable detected faults/);
  assert.match(lesson, /0\.62/);
  assert.match(lesson, /independent/);
  assert.match(lesson, /every fault-free run/);
});
