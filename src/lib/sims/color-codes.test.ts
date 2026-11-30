import test from 'node:test';
import assert from 'node:assert/strict';
import { abs2, apply1, cnot, inner, tensor, H, S, T, dagger, norm2, type State, type Matrix } from '../quantum.ts';
import { codeBasis } from './five-qubit-code.ts';
import { build, transversal, sizeOf, dists, mathLab, guess, type Dist, type Gate } from './color-codes.ts';
import { runMathLab, defaults, InputError } from './math-lab.ts';

const pop = (x: number) => { let k = 0; for (; x; x &= x - 1) k++; return k; };
const near = (a: number, b: number, tol = 1e-9) => assert.ok(Math.abs(a - b) <= tol, `${a} != ${b}`);

// ---- structure ----
test('sizes, face counts, weights and qubit memberships', () => {
  const want: Record<Dist, { n: number; faces: number; sq: number; hex: number }> = { 3: { n: 7, faces: 3, sq: 3, hex: 0 }, 5: { n: 19, faces: 9, sq: 6, hex: 3 }, 7: { n: 37, faces: 18, sq: 9, hex: 9 } };
  for (const d of dists) {
    const b = build(d), w = want[d];
    assert.equal(sizeOf(d), (3 * d * d + 1) / 4);
    assert.equal(b.n, w.n);
    assert.equal(b.faces.length, (b.n - 1) / 2);
    assert.equal(b.faces.length, w.faces);
    assert.equal(b.weights.filter(x => x === 4).length, w.sq);
    assert.equal(b.weights.filter(x => x === 6).length, w.hex);
    assert.equal(b.faces.length, w.sq + w.hex);
    assert.ok(b.perQubit.every(c => c >= 1 && c <= 3));
    // the three corner qubits are in one face only
    assert.equal(b.perQubit.filter(c => c === 1).length, 3);
    // any two faces overlap evenly: all X checks commute with all Z checks
    for (const f of b.faces) for (const g of b.faces) assert.equal(f.filter(q => g.includes(q)).length % 2, 0);
    assert.equal(b.k, 1);
    assert.equal(b.basis.length, (b.n - 1) / 2);
    assert.equal(b.spanSize, 2 ** ((b.n - 1) / 2));
    assert.equal(b.commute, true);
  }
  // Google's distance-5 code: 19 data qubits, six weight-6 checks (3 hexagons, X and Z) and twelve boundary checks (6 squares, X and Z)
  const b5 = build(5);
  assert.equal(2 * b5.weights.filter(x => x === 6).length, 6);
  assert.equal(2 * b5.weights.filter(x => x === 4).length, 12);
});

// ---- distance by brute force, written separately from the lab ----
function distanceBrute(n: number, faces: number[][]): number {
  const fm = faces.map(f => f.reduce((m, q) => m | (1 << q), 0));
  const span = new Set<number>([0]);
  for (const f of fm) for (const w of [...span]) span.add(w ^ f);
  let best = n + 1;
  for (let v = 1; v < 1 << n; v++) {
    const w = pop(v);
    if (w >= best || span.has(v)) continue;
    if (fm.every(f => pop(f & v) % 2 === 0)) best = w;
  }
  return best;
}
function distanceBig(n: number, faces: number[][]): number {
  // Gaussian elimination with BigInt rows, then every kernel word by Gray code
  const rows = faces.map(f => f.reduce((m, q) => m | (1n << BigInt(q)), 0n));
  const piv: number[] = [], red: bigint[] = [];
  for (let col = n - 1; col >= 0; col--) {
    const k = red.length + 0;
    const idx = rows.findIndex((r, i) => i >= k && ((r >> BigInt(col)) & 1n) === 1n);
    if (idx < 0) continue;
    [rows[k], rows[idx]] = [rows[idx], rows[k]];
    for (let i = 0; i < rows.length; i++) if (i !== k && ((rows[i] >> BigInt(col)) & 1n) === 1n) rows[i] ^= rows[k];
    piv.push(col); red.push(rows[k]);
  }
  piv.forEach((_, i) => { red[i] = rows[i]; }); // the reduced rows, after all eliminations
  const free = Array.from({ length: n }, (_, c) => c).filter(c => !piv.includes(c));
  const kernel = free.map(fc => { let v = 1n << BigInt(fc); piv.forEach((pc, i) => { if (((red[i] >> BigInt(fc)) & 1n) === 1n) v |= 1n << BigInt(pc); }); return v; });
  const spanB: bigint[] = []; // span of faces, reduced
  for (const f of faces.map(f => f.reduce((m, q) => m | (1n << BigInt(q)), 0n))) { let v = f; for (const b of spanB) if ((v ^ b) < v) v ^= b; if (v) spanB.push(v); }
  const inSpan = (v: bigint) => { for (const b of spanB) if ((v ^ b) < v) v ^= b; return v === 0n; };
  const popBig = (v: bigint) => { let c = 0; while (v) { c += Number(v & 1n); v >>= 1n; } return c; };
  let best = n + 1, cur = 0n;
  for (let i = 1; i < 2 ** kernel.length; i++) {
    cur ^= kernel[31 - Math.clz32(i & -i)];
    if (cur === 0n) continue;
    const w = popBig(cur);
    if (w < best && !inSpan(cur)) best = w;
  }
  return best;
}
test('distance equals d by brute force for all three codes, and matches the lab', () => {
  assert.equal(distanceBrute(7, build(3).faces), 3);
  assert.equal(distanceBrute(19, build(5).faces), 5);
  assert.equal(distanceBig(37, build(7).faces), 7);
  for (const d of dists) assert.equal(build(d).distance, d);
});

// ---- colours and the sublattice rule, checked separately ----
test('faces are 3-colourable, and the sublattice split meets the sign rule of the S gate', () => {
  for (const d of dists) {
    const b = build(d);
    const F = b.faces.length, col: (number | null)[] = Array(F).fill(null);
    const adj = (i: number, j: number) => b.faces[i].some(q => b.faces[j].includes(q));
    const solve = (i: number): boolean => {
      if (i === F) return true;
      for (let c = 0; c < 3; c++) if (b.faces.every((_, j) => col[j] === null || j === i || !adj(i, j) || col[j] !== c)) { col[i] = c; if (solve(i + 1)) return true; col[i] = null; }
      return false;
    };
    assert.ok(solve(0));
    assert.equal(b.coloured, true);
    // every face has as many red/green/blue neighbours structure: each qubit lies in faces of distinct colours
    for (let q = 0; q < b.n; q++) { const cs = b.faces.flatMap((f, i) => (f.includes(q) ? [b.colors[i]] : [])); assert.equal(new Set(cs).size, cs.length); }
    // S on sublattice 0 and S-dagger on sublattice 1: X^f goes to (-1)^|f ∩ B| i^|f| X^f Z^f; it must equal +X^f Z^f
    const sub = [...(d === 3 ? '0101010' : d === 5 ? '0101010101010101010' : '0101010101010101010101010101010101010')].map(Number);
    for (const f of b.faces) {
      const inB = f.filter(q => sub[q] === 1).length;
      const phase = ((inB % 2 ? 2 : 0) + f.length) % 4; // exponent of i
      assert.equal(phase, 0, 'face ' + f.join(','));
      // S on every qubit instead: the phase is i^|f|, which is -1 for a hexagon
      assert.equal(f.length % 4 === 0, f.length === 4);
    }
  }
});

// ---- dense state vectors, written separately from the lab ----
type SV = { re: Float64Array; im: Float64Array };
function codeStates(n: number, faces: number[][], logical: number): [SV, SV] {
  const fm = faces.map(f => f.reduce((m, q) => m | (1 << q), 0));
  let words = [0];
  for (const f of fm) words = [...words, ...words.map(w => w ^ f)];
  const amp = 1 / Math.sqrt(words.length);
  const zero: SV = { re: new Float64Array(1 << n), im: new Float64Array(1 << n) }, one: SV = { re: new Float64Array(1 << n), im: new Float64Array(1 << n) };
  for (const w of words) { zero.re[w] = amp; one.re[w ^ logical] = amp; }
  return [zero, one];
}
function smallestLogical(n: number, faces: number[][]): number {
  const fm = faces.map(f => f.reduce((m, q) => m | (1 << q), 0));
  const span = new Set<number>([0]);
  for (const f of fm) for (const w of [...span]) span.add(w ^ f);
  let best = 0, bw = n + 1;
  for (let v = 1; v < 1 << n; v++) { const w = pop(v); if (w < bw && !span.has(v) && fm.every(f => pop(f & v) % 2 === 0)) { best = v; bw = w; } }
  return best;
}
function applyGate(sv: SV, n: number, q: number, g: Matrix): SV {
  const re = sv.re.slice(), im = sv.im.slice(), bit = 1 << q;
  const [a, b, c2, d2] = [g[0][0], g[0][1], g[1][0], g[1][1]];
  for (let x = 0; x < re.length; x++) {
    if (x & bit) continue;
    const y = x | bit, xr = sv.re[x], xi = sv.im[x], yr = sv.re[y], yi = sv.im[y];
    re[x] = a.re * xr - a.im * xi + b.re * yr - b.im * yi; im[x] = a.re * xi + a.im * xr + b.re * yi + b.im * yr;
    re[y] = c2.re * xr - c2.im * xi + d2.re * yr - d2.im * yi; im[y] = c2.re * xi + c2.im * xr + d2.re * yi + d2.im * yr;
  }
  return { re, im };
}
const dot = (a: SV, b: SV) => { let re = 0, im = 0; for (let i = 0; i < a.re.length; i++) { re += a.re[i] * b.re[i] + a.im[i] * b.im[i]; im += a.re[i] * b.im[i] - a.im[i] * b.re[i]; } return { re, im }; };
const gateOn = (g: Gate, q: number, sub: number[]): Matrix => (g === 'H' ? H : g === 'S' ? S : g === 'T' ? T : sub[q] === 0 ? S : dagger(S));

function viaStateVector(d: Dist, g: Gate) {
  const b = build(d), n = b.n, logical = smallestLogical(n, b.faces);
  const [zero, one] = codeStates(n, b.faces, logical);
  const sub = [...(d === 3 ? '0101010' : '0101010101010101010')].map(Number);
  let u0 = zero, u1 = one;
  for (let q = 0; q < n; q++) { const m = gateOn(g, q, sub); u0 = applyGate(u0, n, q, m); u1 = applyGate(u1, n, q, m); }
  const m = [[dot(zero, u0), dot(zero, u1)], [dot(one, u0), dot(one, u1)]];
  const p = (z: { re: number; im: number }) => z.re * z.re + z.im * z.im;
  return { leak0: 1 - p(m[0][0]) - p(m[1][0]), leak1: 1 - p(m[0][1]) - p(m[1][1]), m };
}

test('state vectors on 7 and 19 qubits agree with the lab for every gate', () => {
  const names: Record<string, string> = {};
  for (const d of [3, 5] as Dist[]) for (const g of ['H', 'S', 'SS', 'T'] as Gate[]) {
    const sv = viaStateVector(d, g), r = transversal(d, g);
    near(sv.leak0, r.leak[0], 1e-9); near(sv.leak1, r.leak[1], 1e-9);
    assert.equal(sv.leak0 < 1e-9, r.preserved, d + g);
    if (r.preserved) {
      // logical matrix: diagonal for S and SS, a swap-type matrix for H
      const m = sv.m, mag = (z: { re: number; im: number }) => Math.hypot(z.re, z.im);
      if (g === 'H') { near(mag(m[0][0]), Math.SQRT1_2, 1e-9); near(mag(m[1][0]), Math.SQRT1_2, 1e-9); near(mag(m[0][1]), Math.SQRT1_2, 1e-9); near(mag(m[1][1]), Math.SQRT1_2, 1e-9); near(m[0][0].im, 0, 1e-9); }
      else {
        near(mag(m[0][0]), 1, 1e-9); near(mag(m[1][1]), 1, 1e-9); near(mag(m[0][1]), 0, 1e-9);
        // relative phase of |1_L> to |0_L> in units of pi/4
        const ph = Math.atan2(m[0][0].re * m[1][1].im - m[0][0].im * m[1][1].re, m[0][0].re * m[1][1].re + m[0][0].im * m[1][1].im);
        const units = ((Math.round(ph / (Math.PI / 4)) % 8) + 8) % 8;
        names[d + g] = ['identity', 'T', 'S', 'S T', 'Z', 'Z T', 'S†', 'T†'][units];
        assert.equal(r.logical, names[d + g], d + g);
      }
    }
  }
  assert.equal(names['3S'], 'S†'); // Steane code: S on every qubit is the inverse logical S
  assert.equal(names['3SS'], 'S');
  assert.equal(names['5SS'], 'S');
  near(transversal(3, 'T').leak[0], 7 / 16, 1e-12); // the 7/16 of the transversal-gates lesson
  assert.equal(transversal(5, 'S').preserved, false);
  assert.equal(transversal(7, 'S').preserved, false);
  assert.equal(transversal(7, 'SS').preserved, true);
  assert.equal(transversal(7, 'SS').logical, 'S');
  assert.equal(transversal(7, 'T').preserved, false);
  assert.ok(transversal(7, 'T').leak[0] > transversal(5, 'T').leak[0] && transversal(5, 'T').leak[0] > transversal(3, 'T').leak[0]);
});

test('the distance-3 color code is the Steane code: same codewords as the five-qubit helper builds from its checks', () => {
  const b = build(3);
  const gens = [...b.faces.map(f => Array.from({ length: 7 }, (_, q) => (f.includes(q) ? 'X' : 'I')).join('')), ...b.faces.map(f => Array.from({ length: 7 }, (_, q) => (f.includes(q) ? 'Z' : 'I')).join(''))];
  const logicalX = Array.from({ length: 7 }, (_, q) => (q === 0 || q === 1 || q === 2 ? 'X' : 'I')).join('');
  const [zero, one] = codeBasis(gens, logicalX);
  near(norm2(zero), 1); near(abs2(inner(zero, one)), 0);
  // transversal CNOT between two blocks acts as logical CNOT (CSS property)
  const basisIn: [State, State, number, number][] = [[zero, zero, 0, 0], [zero, one, 0, 1], [one, zero, 1, 0], [one, one, 1, 1]];
  for (const [a, c, x, y] of basisIn) {
    let s = tensor(a, c);
    for (let q = 0; q < 7; q++) s = cnot(s, q, 7 + q, 14);
    const want = tensor(x === 0 ? zero : one, (y ^ x) === 0 ? zero : one);
    near(abs2(inner(want, s)), 1, 1e-9);
  }
});

test('lab rows and guess', () => {
  for (const d of dists) for (const g of ['H', 'S', 'SS', 'T']) {
    const rows = Object.fromEntries(runMathLab(mathLab, { d: String(d), gate: g }).map(r => [r.label, r.value]));
    assert.match(rows['Code'], new RegExp('\\[\\[' + sizeOf(d) + ', 1, ' + d + '\\]\\]'));
    assert.match(rows['Smallest logical operator (distance)'], new RegExp('^' + d + ' qubits'));
  }
  assert.equal(guess.choices[guess.answer].startsWith('No: the hexagons'), true);
  for (const c of mathLab.controls) assert.throws(() => runMathLab(mathLab, { ...defaults(mathLab), [c.key]: 'x' }), InputError);
});
