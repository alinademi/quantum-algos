import test from 'node:test';
import assert from 'node:assert/strict';
import { mathLab, guess, stateOf, numbers, marginal, FAMILIES, ghz, wState } from './strong-subadditivity.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';
import { c, mul, conj, add, rng, type Matrix } from '../quantum.ts';

const close = (a: number, b: number, tol = 1e-9) => assert.ok(Math.abs(a - b) <= tol, a + ' != ' + b);
const h = (p: number[]) => p.reduce((t, x) => (x > 1e-300 ? t - x * Math.log2(x) : t), 0);
const h2 = (x: number) => h([x, 1 - x]);
const XS = [0, 0.25, 0.5, 0.75, 1];
const out = (v: Record<string, string>) => Object.fromEntries(runMathLab(mathLab, v).map((r) => [r.label, r.value]));

// Independent partial trace: sum over the traced qubit's two values with explicit index arithmetic, one qubit at a time.
function traceOut(rho: Matrix, n: number, q: number): Matrix {
  const m = 1 << (n - 1), size = 1 << n, out: Matrix = Array.from({ length: m }, () => Array.from({ length: m }, () => c(0)));
  const strip = (i: number) => ((i >> (n - q)) << (n - 1 - q)) | (i & ((1 << (n - 1 - q)) - 1));
  const at = (i: number) => (i >> (n - 1 - q)) & 1;
  for (let i = 0; i < size; i++) for (let j = 0; j < size; j++) if (at(i) === at(j)) out[strip(i)][strip(j)] = add(out[strip(i)][strip(j)], rho[i][j]);
  return out;
}

test('marginals agree with an independent one-qubit-at-a-time partial trace', () => {
  for (const f of FAMILIES) for (const x of [0.3, 1]) {
    const rho = stateOf(f, x);
    const ab = traceOut(rho, 3, 2), bc = traceOut(rho, 3, 0), b = traceOut(bc, 2, 1), a = traceOut(ab, 2, 1);
    const pairs: [Matrix, Matrix][] = [[marginal(rho, [0, 1]), ab], [marginal(rho, [1, 2]), bc], [marginal(rho, [1]), b], [marginal(rho, [0]), a]];
    for (const [mine, theirs] of pairs) mine.forEach((r, i) => r.forEach((z, j) => { close(z.re, theirs[i][j].re); close(z.im, theirs[i][j].im); }));
    close(rho.reduce((t, r, i) => t + r[i].re, 0), 1);
  }
});

test('GHZ with noise: hand-derived spectra', () => {
  // rho_ABC eigenvalues: x + (1-x)/8 once, (1-x)/8 seven times. rho_AB = x(|00><00| + |11><11|)/2 + (1-x) I/4. rho_B = I/2.
  for (const x of XS) {
    const n = numbers(stateOf('ghz-noise', x));
    const abc = h([x + (1 - x) / 8, ...Array(7).fill((1 - x) / 8)]);
    const ab = h([(1 + x) / 4, (1 + x) / 4, (1 - x) / 4, (1 - x) / 4]);
    close(n.abc, abc); close(n.ab, ab); close(n.bc, ab); close(n.b, 1);
    close(n.gap, 2 * ab - 1 - abc);
  }
  close(numbers(stateOf('ghz-noise', 1)).gap, 1);
  close(numbers(stateOf('ghz-noise', 0)).gap, 0);
});

test('W with noise: hand-derived spectra', () => {
  for (const x of XS) {
    const n = numbers(stateOf('w-noise', x));
    const abc = h([x + (1 - x) / 8, ...Array(7).fill((1 - x) / 8)]);
    const ab = h([x / 3 + (1 - x) / 4, 2 * x / 3 + (1 - x) / 4, (1 - x) / 4, (1 - x) / 4]);
    const b = h([2 * x / 3 + (1 - x) / 2, x / 3 + (1 - x) / 2]);
    close(n.abc, abc); close(n.ab, ab); close(n.bc, ab); close(n.b, b);
    close(n.gap, 2 * ab - b - abc);
  }
  close(numbers(stateOf('w-noise', 1)).gap, h2(1 / 3));   // 0.918...: S(AB) = S(B) = h2(1/3), S(ABC) = 0
});

test('dephased GHZ: gap = 1 - h2((1 + x)/2); pure GHZ has 1 bit, the classical copy 0', () => {
  for (const x of XS) {
    const n = numbers(stateOf('ghz-dephase', x));
    close(n.abc, h2((1 + x) / 2)); close(n.ab, 1); close(n.bc, 1); close(n.b, 1);
    close(n.gap, 1 - h2((1 + x) / 2));
  }
  const pure = numbers(stateOf('ghz-dephase', 1));
  close(pure.abc, 0); close(pure.aGivenB, 0); close(pure.aGivenBC, -1);   // S(A|B) = 0 but S(A|BC) = -1
});

test('classical chain: Markov, so equality; entropies match the Shannon formulas', () => {
  for (const x of XS) {
    const n = numbers(stateOf('chain', x));
    close(n.abc, 1 + 2 * h2(x)); close(n.ab, 1 + h2(x)); close(n.bc, 1 + h2(x)); close(n.b, 1);
    close(n.gap, 0);
  }
});

test('Bell pair times independent C: equality although S(A|B) is negative', () => {
  for (const x of XS) {
    const n = numbers(stateOf('bell-c', x));
    close(n.gap, 0);
    const w = [(1 + 3 * x) / 4, (1 - x) / 4, (1 - x) / 4, (1 - x) / 4];
    close(n.abc, h(w)); close(n.ab, h(w)); close(n.bc, 1); close(n.b, 1);
  }
  const bell = numbers(stateOf('bell-c', 1));
  close(bell.aGivenB, -1); close(bell.aGivenBC, -1);
});

test('GHZ and W kets are normalised', () => {
  for (const k of [ghz(), wState()]) close(k.reduce((t, a) => t + a.re * a.re + a.im * a.im, 0), 1);
});

test('random three-qubit states: strong subadditivity, weak monotonicity, subadditivity, Araki-Lieb, conditioning reduces entropy', () => {
  const rand = rng(11);
  const gauss = () => Math.sqrt(-2 * Math.log(1 - rand())) * Math.cos(2 * Math.PI * rand());
  for (let t = 0; t < 40; t++) {
    const rank = 1 + (t % 8), vecs = Array.from({ length: rank }, () => Array.from({ length: 8 }, () => c(gauss(), gauss())));
    let rho: Matrix = Array.from({ length: 8 }, () => Array.from({ length: 8 }, () => c(0)));
    for (const v of vecs) rho = rho.map((r, i) => r.map((z, j) => add(z, mul(v[i], conj(v[j])))));
    const tr = rho.reduce((s, r, i) => s + r[i].re, 0);
    rho = rho.map((r) => r.map((z) => c(z.re / tr, z.im / tr)));
    const n = numbers(rho);
    assert.ok(n.gap >= -1e-9, 'SSA gap ' + n.gap);
    assert.ok(n.ab + n.bc >= n.a + n.cc - 1e-9, 'weak monotonicity');
    assert.ok(n.ac <= n.a + n.cc + 1e-9, 'subadditivity');
    assert.ok(n.ab >= Math.abs(n.a - n.b) - 1e-9, 'Araki-Lieb');
    assert.ok(n.aGivenBC <= n.aGivenB + 1e-9, 'conditioning');
  }
});

test('lab: every setting runs, ends with a non-negative gap, and the guess is the pure GHZ gap of 1 bit', () => {
  for (const f of FAMILIES) for (const x of ['0', '0.25', '0.5', '0.75', '1']) {
    const r = out({ family: f, x });
    assert.ok(+r['Gap I(A:C|B) = right − left'] >= 0);
    close(+r['Gap I(A:C|B) = right − left'], Math.max(0, numbers(stateOf(f, +x)).gap));
    assert.match(r['Adding C to the condition never raises it'], /yes/);
    close(+r['Right side S(AB) + S(BC)'] - +r['Left side S(ABC) + S(B)'], numbers(stateOf(f, +x)).gap);
  }
  assert.equal(guess.choices[guess.answer], 'Exactly 1 bit');
});

test('rejects settings outside the listed options', () => {
  for (const ctl of mathLab.controls) assert.throws(() => runMathLab(mathLab, { ...defaults(mathLab), [ctl.key]: 'invalid' }), InputError);
});
