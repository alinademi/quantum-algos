import test from 'node:test';
import assert from 'node:assert/strict';
import { mathLab, guess, failCounts, oneLevel, level, fixedPoint, levelsFor, minFailingFlips, blockFails, concatenated } from './concatenated-codes.ts';
import { steane } from './steane-code.ts';
import { runMathLab, defaults, InputError } from './math-lab.ts';

const out = (v: Record<string, string>) => Object.fromEntries(runMathLab(mathLab, v).map(r => [r.label, r.value]));
const close = (a: number, b: number, tol: number) => assert.ok(Math.abs(a - b) <= tol, `${a} != ${b}`);
function all(): Record<string, string>[] {
  let cases: Record<string, string>[] = [{}];
  for (const c of mathLab.controls) cases = cases.flatMap(v => c.options!.map(o => ({ ...v, [c.key]: o.value })));
  return cases;
}

// Independent decoder written from the Hamming code by hand: syndrome table from single flips.
const hammingColumns = [1, 2, 3, 4, 5, 6, 7]; // position p has syndrome p; positions 0-based here
const syn = (bits: number[]) => bits.reduce((s, b, i) => (b ? s ^ hammingColumns[i] : s), 0);
function decodeBlock(bits: number[]): number { // returns the logical bit flip (0 or 1) left by decoding
  const s = syn(bits), w = bits.slice();
  if (s) w[s - 1] ^= 1;
  return w.reduce((a, b) => a ^ b, 0);
}

test('one block: every one of the 128 bit-flip patterns agrees with the exact state-vector Steane decoder', () => {
  for (let e = 0; e < 128; e++) {
    const bits = Array.from({ length: 7 }, (_, q) => (e >> (6 - q)) & 1);
    const text = bits.map(b => (b ? 'X' : 'I')).join('');
    const r = steane('0', text);
    const logicalFlip = r.kind !== 'stabilizer';
    assert.equal(blockFails(e), logicalFlip, text);
    assert.equal(decodeBlock(bits) === 1, logicalFlip, text);
  }
});

test('failure counts by weight match the hand enumeration and the leading term is C(7,2) = 21', () => {
  assert.deepEqual(failCounts, [0, 0, 21, 7, 28, 0, 7, 1]);
  assert.equal(failCounts[2], 21); // all C(7,2) pairs fail
  const p = 1e-4;
  close(oneLevel(p) / (21 * p * p), 1, 1e-3);
  close(oneLevel(0), 0, 0);
  close(oneLevel(1), 1, 1e-15); // all seven qubits flipped: weight 7, odd, fails
  close(oneLevel(0.5), 0.5, 1e-15); // half of all patterns fail
});

test('level 2: brute-force hierarchical decoding on 49 bits reproduces the composed map', () => {
  // count failing patterns of weight 0..5 by explicit enumeration over 49 positions
  const N = 49, fail2 = new Array<number>(6).fill(0);
  const block = (mask: number) => decodeBlock(Array.from({ length: 7 }, (_, q) => (mask >> q) & 1));
  const blockTable = Array.from({ length: 128 }, (_, m) => block(m));
  const blocks = new Array<number>(7).fill(0);
  function rec(start: number, w: number, maxW: number) {
    // evaluate current pattern
    let outer = 0;
    for (let b = 0; b < 7; b++) outer |= blockTable[blocks[b]] << b;
    if (blockTable[outer]) fail2[w]++;
    if (w === maxW) return;
    for (let i = start; i < N; i++) { blocks[(i / 7) | 0] ^= 1 << (i % 7); rec(i + 1, w + 1, maxW); blocks[(i / 7) | 0] ^= 1 << (i % 7); }
  }
  rec(0, 0, 5);
  assert.deepEqual(fail2.slice(0, 4), [0, 0, 0, 0]);
  assert.equal(fail2[4], 9261); // 21 pairs of blocks times C(7,2)^2 = 441
  assert.equal(minFailingFlips(2), 4);
  assert.equal(minFailingFlips(1), 2);
  assert.equal(minFailingFlips(3), 8);
  // total failure chance up to weight 5 against level(p, 2) at small p; weights 6 and more add less than C(49,6) p^6
  for (const p of [1e-3, 2e-3]) {
    let s = 0;
    fail2.forEach((n, w) => { s += n * p ** w * (1 - p) ** (N - w); });
    const tail = 13983816 * p ** 6;
    assert.ok(level(p, 2) >= s - 1e-18 && level(p, 2) <= s + tail, `${level(p, 2)} vs ${s}`);
  }
});

test('fixed point: bisection result is a fixed point and separates the two regimes', () => {
  const star = fixedPoint();
  close(star, 0.0645962393, 1e-9); // value from an independent script
  close(oneLevel(star), star, 1e-12);
  assert.ok(oneLevel(0.06) < 0.06 && oneLevel(0.07) > 0.07);
  // below: strictly decreasing sequence; above: increasing toward 1/2
  let x = 0.06; for (let k = 0; k < 6; k++) { const y = oneLevel(x); assert.ok(y < x); x = y; }
  x = 0.07; for (let k = 0; k < 6; k++) { const y = oneLevel(x); assert.ok(y > x && y <= 0.5 + 1e-12); x = y; }
  assert.ok(Math.abs(level(0.1, 12) - 0.5) < 1e-6);
});

test('levels needed and qubit counts', () => {
  assert.equal(levelsFor(0.01, 1e-12), 4);
  assert.equal(levelsFor(0.001, 1e-12), 3);
  assert.equal(levelsFor(0.07, 1e-12), null);
  assert.equal(levelsFor(0.06, 1e-12), 10); // just below p*: many levels
  assert.equal(levelsFor(0.06, 1e-12, 8), null);
  close(level(0.01, 1), 0.00200407496752, 1e-14); // independent script value
  close(level(0.01, 2), 8.355722338383698e-05, 1e-16);
  const r = concatenated('0.01', 3);
  assert.equal(r.qubits, 343); assert.equal(r.distance, 27); assert.equal(r.minFlips, 8);
});

test('lab rows for every setting', () => {
  for (const v of all()) {
    const r = out(v), k = Number(v.levels), p = Number(v.p);
    assert.match(r['Code at level k'], new RegExp('\\[\\[' + 7 ** k + ', 1, ' + 3 ** k + '\\]\\]'));
    assert.ok(r['Logical flip chance at level k (exact)'].length > 0);
    assert.match(r['Smallest flip pattern that defeats this decoder'], new RegExp('^' + 2 ** k + ' flips'));
    const need = levelsFor(p, 1e-12);
    assert.ok(need === null ? r['Levels needed for logical flip chance at most 10⁻¹²'].startsWith('None') : r['Levels needed for logical flip chance at most 10⁻¹²'].startsWith(need + ' levels'));
  }
  assert.equal(out({ p: '0.1', levels: '3' })['Logical flip chance at level k (exact)'].includes('higher'), true);
  assert.equal(out({ p: '0.05', levels: '3' })['Logical flip chance at level k (exact)'].includes('lower'), true);
});

test('guess is computed and correct; bad settings are refused', () => {
  assert.equal(guess.choices[guess.answer], '4 flips');
  for (const c of mathLab.controls) assert.throws(() => runMathLab(mathLab, { ...defaults(mathLab), [c.key]: 'x' }), InputError);
});
