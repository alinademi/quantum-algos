import test from 'node:test';
import assert from 'node:assert/strict';
import { c, basis, apply1, norm2, X, Z, type State } from '../quantum.ts';
import { cssCode, checkStrings, pairs, mathLab, guess } from './css-codes.ts';
import { checks as shorChecks } from './shor-code.ts';
import { generators as steaneGens } from './steane-code.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const gate = { X, Z } as const;
const op = (s: State, p: string) => [...p].reduce((v, ch, q) => (ch === 'I' ? v : apply1(v, gate[ch as 'X' | 'Z'], q, p.length)), s);
const near = (a: number, b: number, tol = 1e-10) => assert.ok(Math.abs(a - b) < tol, `${a} != ${b}`);
const anti = (a: string, b: string) => [...a].filter((x, i) => x !== 'I' && b[i] !== 'I' && x !== b[i]).length % 2 === 1;
const wt = (p: string) => [...p].filter(x => x !== 'I').length;
const mul = (a: string, b: string) => [...a].map((x, i) => { const y = b[i]; if (x === 'I') return y; if (y === 'I') return x; return x === y ? 'I' : 'XYZ'.replace(x, '').replace(y, ''); }).join('');
const allPaulis = (n: number): string[] => n === 0 ? [''] : allPaulis(n - 1).flatMap(r => ['I', 'X', 'Y', 'Z'].map(l => l + r));

/** Rank over F_2 by plain elimination on arrays of 0/1. */
function rankF2(rows: string[]): number {
  const m = rows.map(r => [...r].map(Number));
  let rank = 0;
  const cols = m[0]?.length ?? 0;
  for (let col = 0; col < cols && rank < m.length; col++) {
    const pivot = m.findIndex((row, i) => i >= rank && row[col] === 1);
    if (pivot < 0) continue;
    [m[rank], m[pivot]] = [m[pivot], m[rank]];
    for (let i = 0; i < m.length; i++) if (i !== rank && m[i][col] === 1) m[i] = m[i].map((v, j) => v ^ m[rank][j]);
    rank++;
  }
  return rank;
}
/** Classical code = all words annihilated by the rows (dot product mod 2), as 0/1 arrays. */
function codeWords(rows: string[], n: number): number[][] {
  const out: number[][] = [];
  for (let w = 0; w < 2 ** n; w++) {
    const bits = Array.from({ length: n }, (_, i) => (w >> (n - 1 - i)) & 1);
    if (rows.every(r => [...r].reduce((t, ch, i) => t + Number(ch) * bits[i], 0) % 2 === 0)) out.push(bits);
  }
  return out;
}
const weightOf = (w: number[]) => w.reduce((a, b) => a + b, 0);
const known: Record<string, { n: number; k: number; d1: number; d2: number; d: number | null; valid: boolean }> = {
  steane: { n: 7, k: 1, d1: 3, d2: 3, d: 3, valid: true },
  hamming15: { n: 15, k: 7, d1: 3, d2: 3, d: 3, valid: true },
  rm15: { n: 15, k: 1, d1: 7, d2: 3, d: 3, valid: true },
  shor: { n: 9, k: 1, d1: 3, d2: 2, d: 3, valid: true },
  'four-two-two': { n: 4, k: 2, d1: 2, d2: 2, d: 2, valid: true },
  'bit-flip': { n: 3, k: 1, d1: 3, d2: 1, d: 1, valid: true },
  'rep-both': { n: 3, k: -1, d1: 3, d2: 3, d: null, valid: false },
};

test('every pair: checks, rank, commutation and classical distances recomputed independently', () => {
  assert.deepEqual(pairs.map(p => p.id).sort(), Object.keys(known).sort());
  for (const p of pairs) {
    const r = cssCode(p.id), want = known[p.id];
    const { zChecks, xChecks } = checkStrings(p.id);
    assert.deepEqual(r.zChecks, zChecks); assert.deepEqual(r.xChecks, xChecks);
    zChecks.forEach(z => assert.equal(z.length, want.n)); xChecks.forEach(x => assert.equal(x.length, want.n));
    // all checks independent rows
    assert.equal(rankF2(p.h1), p.h1.length); assert.equal(rankF2(p.h2), p.h2.length);
    const commute = zChecks.every(z => xChecks.every(x => !anti(z, x)));
    assert.equal(r.valid, commute, p.id);
    assert.equal(r.valid, want.valid);
    assert.equal(r.k, want.n - p.h1.length - p.h2.length);
    assert.equal(r.k, want.k);
    // k1 + k2 - n, with k1 and k2 counted as the size of each classical code
    const c1 = codeWords(p.h1, want.n), c2 = codeWords(p.h2, want.n);
    assert.equal(Math.log2(c1.length) + Math.log2(c2.length) - want.n, want.k);
    assert.equal(r.d1, Math.min(...c1.filter(w => weightOf(w) > 0).map(weightOf)), p.id);
    assert.equal(r.d2, Math.min(...c2.filter(w => weightOf(w) > 0).map(weightOf)), p.id);
    assert.equal(r.d1, want.d1); assert.equal(r.d2, want.d2);
    // C2-dual (rows of H2) inside C1  <=>  the two kinds of check commute
    const inC1 = (row: string) => p.h1.every(h => [...h].reduce((t, ch, i) => t + Number(ch) * Number(row[i]), 0) % 2 === 0);
    assert.equal(p.h2.every(inC1), commute);
    assert.equal(r.distance, want.d);
  }
});

test('distance by brute force over every Pauli string (n up to 9) and over every X-only and Z-only string (n = 15)', () => {
  for (const p of pairs) {
    const r = cssCode(p.id);
    if (!r.valid || r.k <= 0) continue;
    const gens = [...r.zChecks, ...r.xChecks];
    let group = ['I'.repeat(p.n)];
    for (const g of gens) group = [...group, ...group.map(h => mul(h, g))];
    const inGroup = new Set(group);
    assert.equal(inGroup.size, 2 ** gens.length);
    if (p.n <= 9) {
      const logical = allPaulis(p.n).filter(s => gens.every(g => !anti(g, s)) && !inGroup.has(s));
      assert.equal(Math.min(...logical.map(wt)), r.distance, p.id);
    } else {
      // a mixed string weighs at least as much as its X part or its Z part alone, so pure strings suffice
      let best = Infinity;
      for (let w = 1; w < 2 ** p.n; w++) {
        const bits = Array.from({ length: p.n }, (_, i) => (w >> (p.n - 1 - i)) & 1);
        for (const letter of ['X', 'Z']) {
          const s = bits.map(b => (b ? letter : 'I')).join('');
          if (gens.every(g => !anti(g, s)) && !inGroup.has(s)) best = Math.min(best, weightOf(bits));
        }
      }
      assert.equal(best, r.distance, p.id);
    }
  }
});

test('code dimension equals 2^k, from the trace of the common +1 projector (n up to 9)', () => {
  for (const p of pairs) {
    const r = cssCode(p.id);
    if (!r.valid || p.n > 9) continue;
    const gens = [...r.zChecks, ...r.xChecks];
    let trace = 0;
    for (let i = 0; i < 2 ** p.n; i++) {
      let v: State = basis(p.n, i);
      for (const g of gens) {
        if (norm2(v) < 1e-18) break;
        const w = op(v, g); v = v.map((z, k) => c(0.5 * (z.re + w[k].re), 0.5 * (z.im + w[k].im)));
      }
      trace += v[i].re;
    }
    near(trace, 2 ** r.k, 1e-9);
  }
});

test('the lab pairs agree with the Shor and Steane lessons', () => {
  const shor = cssCode('shor');
  assert.deepEqual([...shor.zChecks, ...shor.xChecks].sort(), [...shorChecks].sort());
  const st = cssCode('steane');
  assert.deepEqual([...st.zChecks, ...st.xChecks], [...steaneGens]);
});

test('the repetition-code clash from the page and the Shor degeneracy example', () => {
  const bad = cssCode('rep-both');
  assert.deepEqual(bad.clash, { z: 'ZZI', x: 'IXX' });
  assert.equal(anti('ZZI', 'IXX'), true);
  assert.equal(bad.k, -1);
  // Shor code: a weight-2 Z-type string inside one block is a stabilizer, so distance 3 exceeds min(d1, d2) = 2
  const shor = cssCode('shor');
  assert.equal(Math.min(shor.d1, shor.d2), 2);
  assert.equal(shor.distance, 3);
  assert.ok(shor.zChecks.includes('ZZIIIIIII'));
  // Hamming family: [[2^r - 1, 2^r - 1 - 2r, 3]] at r = 3 and 4
  assert.equal(7 - 2 * 3, 1);
  assert.equal(15 - 2 * 4, 7);
});

test('lab rows, guess and input checks', () => {
  const rows = runMathLab(mathLab, defaults(mathLab));
  const get = (label: string) => rows.find(r => r.label.startsWith(label))?.value ?? '';
  assert.equal(get('Code parameters'), '[[7, 1, 3]]');
  assert.equal(get('Does every Z-type check'), 'Yes');
  const bad = runMathLab(mathLab, { pair: 'rep-both' });
  assert.match(bad.find(r => r.label.startsWith('Does every Z-type'))!.value, /^No: ZZI and IXX overlap on an odd number of qubits/);
  assert.match(bad.find(r => r.label.startsWith('Logical qubits'))!.value, /1 \+ 1 − 3 = −1/);
  assert.equal(runMathLab(mathLab, { pair: 'bit-flip' }).find(r => r.label.startsWith('Code parameters'))?.value, '[[3, 1, 1]]');
  assert.equal(runMathLab(mathLab, { pair: 'rm15' }).find(r => r.label.startsWith('Classical minimum'))?.value, 'd1 = 7, d2 = 3');
  assert.equal(guess.choices[guess.answer], 'Not a code: some Z-type and X-type checks anticommute');
  for (const e of [{ pair: 'nope' }, {}, { pair: 'steane', extra: '1' }]) assert.throws(() => runMathLab(mathLab, e as Record<string, string>), InputError);
  assert.throws(() => cssCode('nope'), InputError);
});
