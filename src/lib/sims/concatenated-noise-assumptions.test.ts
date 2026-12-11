import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { oneLevel, level, fixedPoint, concatenated } from './concatenated-codes.ts';

const n = 7;
function count(w: number) { let k = 0; for (; w; w >>>= 1) k += w & 1; return k; }
function fails(mask: number) {
  let syndrome = 0; for (let i = 0; i < n; i++) if (mask & (1 << i)) syndrome ^= i + 1;
  return (count(mask) + +(syndrome !== 0)) % 2 === 1;
}
const probOf = (dist: number[], subset: number) => dist.reduce((sum, p, mask) => sum + ((mask & subset) === subset ? p : 0), 0);
const failure = (dist: number[]) => dist.reduce((s, p, mask) => s + (fails(mask) ? p : 0), 0);
function iid(p: number) { return Array.from({ length: 1 << n }, (_, m) => p ** count(m) * (1 - p) ** (n - count(m))); }
function local(dist: number[], p: number) { for (let m = 1; m < 1 << n; m++) assert.ok(probOf(dist, m) <= p ** count(m) + 1e-14); }
const relative = (a: number, b: number) => { assert.ok(a > 0 && b > 0); assert.ok(Math.abs(a / b - 1) < 1e-10, `${a} != ${b}`); };

test('local stochastic bounds allow dependent faults; same marginal does not imply IID decoder recurrence', () => {
  for (const p of [.001, .01, .05, .1]) {
    const exclusive = Array(1 << n).fill(0); exclusive[0] = 1 - n * p;
    for (let i = 0; i < n; i++) exclusive[1 << i] = p;
    local(exclusive, p);
    for (let i = 0; i < n; i++) assert.equal(probOf(exclusive, 1 << i), p);
    assert.equal(probOf(exclusive, 3), 0); assert.equal(failure(exclusive), 0);
    assert.ok(failure(iid(p)) > 0); relative(oneLevel(p), failure(iid(p)));
    const pair = Array(1 << n).fill(0); pair[0] = 1 - p * p; pair[3] = p * p;
    local(pair, p); assert.equal(probOf(pair, 3), p * p); assert.notEqual(probOf(pair, 1) * probOf(pair, 2), probOf(pair, 3));
    const arbitrary = Array(1 << n).fill(0); arbitrary[0] = 1 - p; arbitrary[127] = p;
    assert.equal(failure(arbitrary), p); assert.ok(probOf(arbitrary, 3) > p * p);
  }
});

test('disjoint witness pair bound preserves joint bad-event strength without independent bad rectangles', () => {
  // One common random event causes two faults in EACH of two disjoint three-location rectangles.
  // This is correlated even at level one, but has probability p^4 and obeys every local subset bound.
  for (const p of [.01, .05, .1]) {
    const dist = Array(64).fill(0); dist[0] = 1 - p ** 4; dist[0b011011] = p ** 4;
    for (let m = 1; m < 64; m++) assert.ok(probOf(dist, m) <= p ** count(m) + 1e-15);
    const bad = (m: number, shift: number) => count((m >> shift) & 7) >= 2;
    const both = dist.reduce((a, q, m) => a + (bad(m, 0) && bad(m, 3) ? q : 0), 0);
    assert.equal(both, p ** 4); assert.ok(both <= (3 * p * p) ** 2);
    const one = dist.reduce((a, q, m) => a + (bad(m, 0) ? q : 0), 0);
    assert.notEqual(both, one * one);
  }
});

test('independent exact closed-form fixed point and all IID menu probabilities, including tiny values', () => {
  const q = (9 - Math.sqrt(57)) / 24, star = (1 - Math.sqrt(1 - 4 * q)) / 2;
  assert.ok(Math.abs(fixedPoint() - star) < 1e-12);
  for (const p of [.001, .01, .05, .06, .07, .1]) {
    let v = p;
    for (let k = 0; k <= 4; k++) {
      relative(level(p, k), v); const r = concatenated(String(p), k); relative(r.pk, v);
      assert.equal(r.minFlips, 2 ** k); assert.equal(r.qubits, 7 ** k); assert.equal(r.distance, 3 ** k);
      v = failure(iid(v));
    }
  }
});

test('lesson explicitly separates correlated theorem and IID toy, including joint bounds and overlap', () => {
  const s = readFileSync(new URL('../../content/stops/concatenated-codes.mdx', import.meta.url), 'utf8');
  assert.doesNotMatch(s, /Faults must be independent/);
  assert.match(s, /local stochastic/); assert.match(s, /specified set/); assert.match(s, /truncated/);
  assert.match(s, /not arbitrary correlations|Arbitrary correlations/); assert.match(s, /independent bit flips/);
});
