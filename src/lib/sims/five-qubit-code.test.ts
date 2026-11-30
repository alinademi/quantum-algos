import test from 'node:test';
import assert from 'node:assert/strict';
import { c, basis, apply1, inner, norm2, abs2, add, mul as cmul, conj, X, Y, Z, type State } from '../quantum.ts';
import { fiveQubit, generators, logicalX, logicalZ, codewords, mathLab, guess, decoder5, singles5 } from './five-qubit-code.ts';
import { starts, initialState, type Start } from './error-correction.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

// Independent Pauli application: one quantum.ts gate per qubit.
const gate = { X, Y, Z } as const;
const op = (s: State, p: string) => [...p].reduce((v, ch, q) => (ch === 'I' ? v : apply1(v, gate[ch as 'X' | 'Y' | 'Z'], q, p.length)), s);
const near = (a: number, b: number, tol = 1e-10) => assert.ok(Math.abs(a - b) < tol, `${a} != ${b}`);
const sameState = (a: State, b: State) => a.forEach((z, i) => { near(z.re, b[i].re); near(z.im, b[i].im); });
const anti = (a: string, b: string) => [...a].filter((x, i) => x !== 'I' && b[i] !== 'I' && x !== b[i]).length % 2 === 1;
const wt = (p: string) => [...p].filter(x => x !== 'I').length;
const mul = (a: string, b: string) => [...a].map((x, i) => { const y = b[i]; if (x === 'I') return y; if (y === 'I') return x; return x === y ? 'I' : 'XYZ'.replace(x, '').replace(y, ''); }).join('');
const allPaulis = (n: number): string[] => n === 0 ? [''] : allPaulis(n - 1).flatMap(r => ['I', 'X', 'Y', 'Z'].map(l => l + r));

// Hand-computed with the anticommutation rule (order: XZZXI, IXZZX, XIXZZ, ZXIXZ).
const table: Record<string, string> = {
  IIIII: '0000',
  XIIII: '0001', YIIII: '1011', ZIIII: '1010',
  IXIII: '1000', IYIII: '1101', IZIII: '0101',
  IIXII: '1100', IIYII: '1110', IIZII: '0010',
  IIIXI: '0110', IIIYI: '1111', IIIZI: '1001',
  IIIIX: '0011', IIIIY: '0111', IIIIZ: '0100',
};

test('generators commute, are independent, and fix a two-dimensional space', () => {
  assert.deepEqual([...generators], ['XZZXI', 'IXZZX', 'XIXZZ', 'ZXIXZ']);
  const states = Array.from({ length: 32 }, (_, i) => basis(5, i));
  for (const a of generators) for (const b of generators)
    for (const s of states) sameState(op(op(s, a), b), op(op(s, b), a));
  // dim = trace of the product of projectors (I+g)/2
  let trace = 0;
  for (let i = 0; i < 32; i++) {
    let v = basis(5, i);
    for (const g of generators) { const w = op(v, g); v = v.map((z, k) => c(0.5 * (z.re + w[k].re), 0.5 * (z.im + w[k].im))); }
    trace += v[i].re;
  }
  near(trace, 2);
  // 16 distinct products, all of weight 4 except the identity; the fifth cyclic shift is in the group
  let group = ['IIIII'];
  for (const g of generators) group = [...group, ...group.map(h => mul(h, g))];
  assert.equal(new Set(group).size, 16);
  assert.deepEqual(group.map(wt).sort(), [0, ...Array(15).fill(4)]);
  assert.ok(group.includes('ZZXIX'));
  // no non-identity element is purely X-type or purely Z-type
  group.filter(g => g !== 'IIIII').forEach(g => { assert.ok(!/^[IX]+$/.test(g) && !/^[IZ]+$/.test(g), g); });
});

test('logical operators commute with the checks and anticommute with each other', () => {
  assert.equal(logicalX, 'XXXXX');
  assert.equal(logicalZ, 'ZZZZZ');
  for (const g of generators) { assert.equal(anti(g, logicalX), false); assert.equal(anti(g, logicalZ), false); }
  assert.equal(anti(logicalX, logicalZ), true);
  for (let i = 0; i < 32; i++) {
    const s = basis(5, i), a = op(op(s, logicalX), logicalZ), b = op(op(s, logicalZ), logicalX);
    sameState(a, b.map(z => c(-z.re, -z.im)));
  }
});

test('codewords: orthonormal, fixed by every check, and equal to the signed sum over the stabilizer group', () => {
  const [zero, one] = codewords;
  near(norm2(zero), 1); near(norm2(one), 1); near(abs2(inner(zero, one)), 0);
  for (const s of [zero, one]) for (const g of generators) sameState(op(s, g), s);
  sameState(op(zero, logicalZ), zero);
  sameState(op(one, logicalZ), one.map(z => c(-z.re, -z.im)));
  sameState(op(zero, logicalX), one);
  // independent construction: add up g|00000> over all 16 ordered products of the generators
  let sum: State = basis(5, 0).map(() => c(0));
  for (let mask = 0; mask < 16; mask++) {
    let v = basis(5, 0);
    generators.forEach((g, j) => { if (mask >> j & 1) v = op(v, g); });
    sum = sum.map((z, i) => add(z, v[i]));
  }
  const scaled = sum.map(z => c(z.re / 4, z.im / 4));
  near(norm2(scaled), 1);
  sameState(scaled, zero);
  // sixteen basis states, every amplitude +-1/4
  const support = zero.filter(z => abs2(z) > 1e-12);
  assert.equal(support.length, 16);
  support.forEach(z => { near(Math.abs(z.re), 0.25); near(z.im, 0); });
});

test('the 16 syndromes: identity and the 15 single-qubit Paulis each give a different one (perfect code)', () => {
  assert.deepEqual(singles5.slice().sort(), Object.keys(table).sort());
  const seen = new Set<string>();
  for (const e of singles5) {
    const syn = generators.map(g => (anti(g, e) ? '1' : '0')).join('');
    assert.equal(syn, table[e]);
    seen.add(syn);
    // the same value measured on the actual damaged state, with one gate per qubit
    for (const word of codewords) {
      const damaged = op(word, e);
      generators.forEach((g, k) => { const z = inner(damaged, op(damaged, g)); near(z.re, table[e][k] === '0' ? 1 : -1); near(z.im, 0); });
    }
    assert.equal(decoder5.get(table[e]), e);
  }
  assert.equal(seen.size, 16);
  assert.equal(2 * (1 + 3 * 5), 2 ** 5);       // quantum Hamming bound holds with equality
  assert.ok(2 * (1 + 3 * 4) > 2 ** 4);          // four qubits fail the same counting bound
});

test('distance is 3: every undetectable Pauli outside the stabilizer has weight at least 3, and weight 3 occurs', () => {
  let group = ['IIIII'];
  for (const g of generators) group = [...group, ...group.map(h => mul(h, g))];
  const inGroup = new Set(group);
  const logical = allPaulis(5).filter(p => generators.every(g => !anti(g, p)) && !inGroup.has(p));
  assert.equal(logical.length, 48); // 2^(10-4) = 64 normalizer strings, minus 16 stabilizer strings
  assert.equal(Math.min(...logical.map(wt)), 3);
  assert.ok(logical.some(p => wt(p) === 3));
  // the page's example: X_L times the first check is IYYIX (up to sign), a weight-3 logical operator
  assert.equal(mul(logicalX, generators[0]), 'IYYIX');
  assert.ok(logical.includes('IYYIX'));
});

test('Knill-Laflamme condition on the fifteen single-qubit errors and identity', () => {
  const [zero, one] = codewords;
  for (const a of singles5) for (const b of singles5) {
    const z00 = inner(op(zero, a), op(zero, b)), z11 = inner(op(one, a), op(one, b)), z01 = inner(op(zero, a), op(one, b));
    near(z00.re, z11.re); near(z00.im, z11.im); near(z01.re, 0); near(z01.im, 0);
  }
});

test('every single-qubit Pauli error is repaired exactly on every input; the lab agrees', () => {
  for (const start of starts) for (const e of singles5) {
    const r = fiveQubit(start, e);
    assert.equal(r.syndrome, table[e]);
    assert.equal(r.kind, 'stabilizer');
    near(r.fidelity, 1);
    const input = initialState(start);
    near(r.output[0].re, input[0].re); near(r.output[0].im, input[0].im);
    near(r.output[1].re, input[1].re); near(r.output[1].im, input[1].im);
  }
});

test('every two-qubit Pauli error is detected but wrongly repaired: the leftover is a logical operator', () => {
  const [zero, one] = codewords;
  const input = initialState('biased');
  const encoded = zero.map((z, i) => add(cmul(input[0], z), cmul(input[1], one[i])));
  const twoQubit = allPaulis(5).filter(p => wt(p) === 2);
  assert.equal(twoQubit.length, 90);
  for (const e of twoQubit) {
    const r = fiveQubit('biased', e);
    assert.notEqual(r.syndrome, '0000');
    assert.ok(['X', 'Y', 'Z'].includes(r.kind), e);
    assert.ok(r.fidelity < 1 - 1e-6, e);
    // independent: apply error and the table correction with one gate per qubit, then overlap with the input
    const out = op(op(encoded, e), r.correction);
    const a = inner(zero, out), b = inner(one, out);
    const f = abs2(add(cmul(conj(input[0]), a), cmul(conj(input[1]), b)));
    near(f, r.fidelity);
    // leftover is a nontrivial normalizer element, never a stabilizer
    assert.ok(generators.every(g => !anti(g, r.leftover)));
    assert.ok(wt(r.leftover) <= 3);
  }
});

test('no CSS code has parameters [[5,1,3]]: exhaustive search over every X-type and Z-type stabilizer pair', () => {
  const n = 5, vectors = Array.from({ length: 32 }, (_, i) => i);
  const dot = (a: number, b: number) => { let x = a & b, p = 0; while (x) { p ^= 1; x &= x - 1; } return p; };
  // all subspaces of F_2^5, as sorted word lists
  const subspaces = new Map<string, number[]>();
  const grow = (sp: number[]) => {
    const key = sp.join(',');
    if (subspaces.has(key)) return;
    subspaces.set(key, sp);
    for (const v of vectors) if (!sp.includes(v)) grow([...new Set([...sp, ...sp.map(w => w ^ v)])].sort((p, q) => p - q));
  };
  grow([0]);
  assert.equal(subspaces.size, 374); // 1 + 31 + 155 + 155 + 31 + 1
  const dim = (sp: number[]) => Math.log2(sp.length);
  const toStr = (x: number, letter: string) => Array.from({ length: n }, (_, q) => ((x >> (n - 1 - q)) & 1 ? letter : 'I')).join('');
  const results: { k: number; d: number }[] = [];
  const all = allPaulis(n);
  for (const A of subspaces.values()) for (const B of subspaces.values()) {
    if (dim(A) + dim(B) !== 4) continue;
    if (!A.every(a => B.every(b => dot(a, b) === 0))) continue;
    // generator strings of the full stabilizer group, then brute force over all 1024 Pauli strings
    const sx = A.map(a => toStr(a, 'X')), sz = B.map(b => toStr(b, 'Z'));
    const group = new Set<string>();
    for (const x of sx) for (const z of sz) group.add(mul(x, z));
    const gens = [...sx, ...sz];
    const normalizer = all.filter(p => gens.every(g => !anti(g, p)));
    assert.equal(normalizer.length, 2 ** (2 * n - 4));
    const d = Math.min(...normalizer.filter(p => !group.has(p)).map(wt));
    results.push({ k: 1, d });
  }
  assert.ok(results.length > 50, 'search is not vacuous');
  assert.equal(Math.max(...results.map(r => r.d)), 2);
  assert.ok(results.every(r => r.d < 3));
});

test('lab: rows, guess and input checks', () => {
  const rows = runMathLab(mathLab, defaults(mathLab));
  const get = (label: string) => rows.find(r => r.label.startsWith(label))?.value ?? '';
  assert.equal(get('Ideal syndrome'), '0011');
  assert.match(get('Left after correction'), /^XIZIX: Logical Z/);
  assert.equal(get('Syndromes used'), '16 of 16');
  assert.equal(guess.choices[guess.answer], 'An error is seen, but the fix leaves a logical error');
  const single = runMathLab(mathLab, { start: '0', error: 'iiiii' });
  assert.equal(single.find(r => r.label === 'Correction applied')?.value, 'None');
  assert.equal(single.find(r => r.label.startsWith('Squared fidelity'))?.value.startsWith('≈ 1.000000'), true);
  for (const bad of [{ start: 'bad', error: 'XIZII' }, { start: '0', error: 'XIZI' }, { start: '0', error: 'XIZIQ' }, { start: '0', error: 'XIZIIX' }, { start: '0' }, { start: '0', error: 'XIZII', extra: '1' }])
    assert.throws(() => runMathLab(mathLab, bad as Record<string, string>), InputError);
  assert.throws(() => fiveQubit('unknown' as Start, 'IIIII'), InputError);
});
