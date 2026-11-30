import test from 'node:test';
import assert from 'node:assert/strict';
import { c, basis, apply1, inner, norm2, abs2, add, mul as cmul, conj, X, Y, Z, type State } from '../quantum.ts';
import { steane, generators, zChecks, xChecks, logicalX, logicalZ, codewords, mathLab, guess, positionOf } from './steane-code.ts';
import { starts, initialState, type Start } from './error-correction.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const gate = { X, Y, Z } as const;
const op = (s: State, p: string) => [...p].reduce((v, ch, q) => (ch === 'I' ? v : apply1(v, gate[ch as 'X' | 'Y' | 'Z'], q, p.length)), s);
const near = (a: number, b: number, tol = 1e-10) => assert.ok(Math.abs(a - b) < tol, `${a} != ${b}`);
const sameState = (a: State, b: State) => a.forEach((z, i) => { near(z.re, b[i].re); near(z.im, b[i].im); });
const anti = (a: string, b: string) => [...a].filter((x, i) => x !== 'I' && b[i] !== 'I' && x !== b[i]).length % 2 === 1;
const wt = (p: string) => [...p].filter(x => x !== 'I').length;
const mul = (a: string, b: string) => [...a].map((x, i) => { const y = b[i]; if (x === 'I') return y; if (y === 'I') return x; return x === y ? 'I' : 'XYZ'.replace(x, '').replace(y, ''); }).join('');
const allPaulis = (n: number): string[] => n === 0 ? [''] : allPaulis(n - 1).flatMap(r => ['I', 'X', 'Y', 'Z'].map(l => l + r));
const word = (s: string) => parseInt(s, 2);

// The eight words of the even subcode (dual of the Hamming code), written out by hand as sums of the three rows.
const even = ['0000000', '1010101', '0110011', '0001111', '1100110', '1011010', '0111100', '1101001'];

test('Hamming code facts used by the lesson', () => {
  const rows = ['1010101', '0110011', '0001111'];
  const popc = (x: number) => { let k = 0; for (; x; x &= x - 1) k++; return k; };
  const hamming = Array.from({ length: 128 }, (_, w) => w).filter(w => rows.every(r => popc(word(r) & w) % 2 === 0));
  assert.equal(hamming.length, 16);
  assert.equal(Math.min(...hamming.filter(w => w).map(popc)), 3);
  assert.equal(hamming.filter(w => popc(w) === 3).length, 7);
  assert.equal(hamming.filter(w => popc(w) === 4).length, 7);
  let span = [0];
  for (const r of rows) span = [...span, ...span.map(w => w ^ word(r))];
  assert.deepEqual([...even.map(word)].sort((x, y) => x - y), span.sort((x, y) => x - y));
  even.forEach(w => assert.ok(hamming.includes(word(w))));
  // the even-weight Hamming words are exactly the eight listed, and the odd-weight ones are their complements
  assert.deepEqual(hamming.filter(w => popc(w) % 2 === 0).sort((a, b) => a - b), even.map(word).sort((a, b) => a - b));
  assert.deepEqual(hamming.filter(w => popc(w) % 2 === 1).sort((a, b) => a - b), even.map(w => 127 ^ word(w)).sort((a, b) => a - b));            // dual inside the Hamming code
  assert.deepEqual(even.map(w => [...w].filter(b => b === '1').length).sort(), [0, 4, 4, 4, 4, 4, 4, 4]);
  // position p of a single flip gives the binary number p: check 1 is the lowest bit
  for (let p = 1; p <= 7; p++) assert.equal(rows.map(r => r[p - 1]).join(''), [p & 1, (p >> 1) & 1, (p >> 2) & 1].join(''));
});

test('stabilizer: six commuting independent checks fixing a two-dimensional space; logical operators', () => {
  assert.deepEqual(zChecks, ['ZIZIZIZ', 'IZZIIZZ', 'IIIZZZZ']);
  assert.deepEqual(xChecks, ['XIXIXIX', 'IXXIIXX', 'IIIXXXX']);
  assert.deepEqual(generators, [...zChecks, ...xChecks]);
  for (const a of generators) for (const b of generators) assert.equal(anti(a, b), false);
  let trace = 0;
  for (let i = 0; i < 128; i++) {
    let v = basis(7, i);
    for (const g of generators) {
      if (norm2(v) < 1e-18) break;   // projected to zero: this basis state contributes nothing
      const w = op(v, g); v = v.map((z, k) => c(0.5 * (z.re + w[k].re), 0.5 * (z.im + w[k].im)));
    }
    trace += v[i].re;
  }
  near(trace, 2);
  let group = ['IIIIIII'];
  for (const g of generators) group = [...group, ...group.map(h => mul(h, g))];
  assert.equal(new Set(group).size, 64);
  const counts: Record<number, number> = {};
  group.forEach(g => { counts[wt(g)] = (counts[wt(g)] ?? 0) + 1; });
  assert.deepEqual(counts, { 0: 1, 4: 21, 6: 42 });
  assert.equal(Math.min(...group.filter(g => wt(g) > 0).map(wt)), 4);
  assert.equal(logicalX, 'XXXXXXX');
  assert.equal(logicalZ, 'ZZZZZZZ');
  for (const g of generators) { assert.equal(anti(g, logicalX), false); assert.equal(anti(g, logicalZ), false); }
  assert.equal(anti(logicalX, logicalZ), true);
});

test('codewords are the equal superpositions of the even subcode and its complement coset', () => {
  const [zero, one] = codewords;
  const r = Math.SQRT1_2 / 2; // 1/sqrt(8)
  const expectedZero = basis(7, 0).map(() => c(0)), expectedOne = basis(7, 0).map(() => c(0));
  even.forEach(w => { expectedZero[word(w)] = c(r); expectedOne[127 ^ word(w)] = c(r); });
  sameState(zero, expectedZero);
  sameState(one, expectedOne);
  near(norm2(zero), 1); near(abs2(inner(zero, one)), 0);
  for (const g of generators) for (const s of [zero, one]) sameState(op(s, g), s);
});

test('syndromes: an X error at position p fails the Z-type checks in the binary pattern of p, a Z error the X-type checks', () => {
  for (let p = 1; p <= 7; p++) {
    const bits = [p & 1, (p >> 1) & 1, (p >> 2) & 1].join('');
    const xe = 'I'.repeat(p - 1) + 'X' + 'I'.repeat(7 - p), ze = xe.replace('X', 'Z'), ye = xe.replace('X', 'Y');
    assert.equal(zChecks.map(g => (anti(g, xe) ? '1' : '0')).join(''), bits);
    assert.equal(xChecks.map(g => (anti(g, ze) ? '1' : '0')).join(''), bits);
    assert.equal(positionOf(bits), p);
    const r = steane('0', ye);
    assert.equal(r.zBits, bits); assert.equal(r.xBits, bits);
    // eigenvalues measured on the damaged state itself
    const damaged = op(codewords[0], xe);
    zChecks.forEach((g, k) => near(inner(damaged, op(damaged, g)).re, bits[k] === '0' ? 1 : -1));
  }
  assert.equal(positionOf('000'), 0);
});

test('all 64 patterns with X part and Z part each of weight at most one are repaired exactly, using all 64 syndromes', () => {
  const syndromes = new Set<string>();
  const patterns: string[] = [];
  for (let a = 0; a <= 7; a++) for (let b = 0; b <= 7; b++) {
    const e = [...'IIIIIII'].map((_, q) => { const x = a === q + 1, z = b === q + 1; return x && z ? 'Y' : x ? 'X' : z ? 'Z' : 'I'; }).join('');
    patterns.push(e);
    for (const start of starts) {
      const r = steane(start, e);
      assert.equal(r.kind, 'stabilizer', e);
      near(r.fidelity, 1);
      const input = initialState(start);
      near(r.output[0].re, input[0].re); near(r.output[0].im, input[0].im); near(r.output[1].re, input[1].re); near(r.output[1].im, input[1].im);
      if (start === '0') syndromes.add(r.zBits + r.xBits);
    }
  }
  assert.equal(new Set(patterns).size, 64);
  assert.equal(syndromes.size, 64);
  assert.equal(patterns.filter(p => wt(p) === 2).length, 42);
  assert.equal(patterns.filter(p => wt(p) === 1).length, 21);
});

test('distance is 3 by brute force, and exactly 42 of the 189 weight-2 errors are repaired', () => {
  let group = ['IIIIIII'];
  for (const g of generators) group = [...group, ...group.map(h => mul(h, g))];
  const inGroup = new Set(group);
  const logical = allPaulis(7).filter(p => generators.every(g => !anti(g, p)) && !inGroup.has(p));
  assert.equal(logical.length, 2 ** (14 - 6) - 64); // normalizer strings minus stabilizer strings
  assert.equal(Math.min(...logical.map(wt)), 3);
  assert.equal(2 * (1 + 3 * 7), 44); // not perfect: 44 < 128
  const two = allPaulis(7).filter(p => wt(p) === 2);
  assert.equal(two.length, 189);
  let fixed = 0;
  for (const e of two) {
    const xs = [...e].filter(p => p === 'X' || p === 'Y').length, zs = [...e].filter(p => p === 'Z' || p === 'Y').length;
    const r = steane('biased', e);
    if (r.kind === 'stabilizer') { fixed++; assert.ok(xs <= 1 && zs <= 1, e); } else { assert.ok(xs > 1 || zs > 1, e); assert.ok(['X', 'Y', 'Z'].includes(r.kind)); }
  }
  assert.equal(fixed, 42);
  const r = steane('biased', 'XXIIIII');
  assert.equal(r.leftover, 'XXXIIII');
  assert.equal(r.kind, 'X');
});

test('lab rows, guess and input checks', () => {
  const rows = runMathLab(mathLab, defaults(mathLab));
  const get = (label: string) => rows.find(r => r.label.startsWith(label))?.value ?? '';
  assert.match(get('Z-type check result'), /^100:/);
  assert.match(get('X-type check result'), /^001:/);
  assert.match(get('Left after correction'), /^IIIIIII: Nothing/);
  assert.equal(guess.choices[guess.answer], 'Yes: both are fixed');
  const bad = runMathLab(mathLab, { start: 'biased', error: 'XXIIIII' });
  assert.match(bad.find(r => r.label.startsWith('Left after correction'))!.value, /Logical X/);
  assert.match(bad.find(r => r.label.startsWith('Z-type check result'))!.value, /checks 1 and 2 fail, so position 1 \+ 2 = 3/);
  for (const e of [{ start: 'bad', error: 'XIIZIII' }, { start: '0', error: 'XIIZII' }, { start: '0', error: 'XIIZIIQ' }, { start: '0' }, { start: '0', error: 'XIIZIII', extra: '1' }])
    assert.throws(() => runMathLab(mathLab, e as Record<string, string>), InputError);
  assert.throws(() => steane('nope' as Start, 'IIIIIII'), InputError);
  // fidelity of the unchanged state is one
  const none = steane('plus-i', 'iiiiiii');
  near(none.fidelity, 1);
  const input = initialState('plus-i'), z = add(cmul(conj(input[0]), none.output[0]), cmul(conj(input[1]), none.output[1]));
  near(abs2(z), 1);
});
