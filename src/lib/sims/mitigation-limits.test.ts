import test from 'node:test';
import assert from 'node:assert/strict';
import { c, X, Y, Z, I, matMul, type Matrix } from '../quantum.ts';
import { mathLab, guess, limits, gammaOne, sci, qubitOptions, depthOptions, errorOptions } from './mitigation-limits.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const near = (a: number, b: number, tol = 1e-9) => assert.ok(Math.abs(a - b) <= tol * Math.max(1, Math.abs(a), Math.abs(b)), a + ' != ' + b);
const out = (v: Record<string, string>) => Object.fromEntries(runMathLab(mathLab, v).map(r => [r.label, r.value]));
const paulis: Matrix[] = [I, X, Y, Z];
const add = (a: Matrix, b: Matrix, k = 1): Matrix => a.map((row, i) => row.map((x, j) => c(x.re + k * b[i][j].re, x.im + k * b[i][j].im)));
const scaleM = (a: Matrix, k: number): Matrix => a.map(row => row.map(x => c(k * x.re, k * x.im)));
const conjP = (P: Matrix, r: Matrix) => matMul(matMul(P, r), P); // Paulis are Hermitian and unitary

// Independent construction: Walsh-Hadamard transform over the Pauli labels (a, b) in Z2^2k. Eigenvalue vector -> weights.
// Two Paulis label bits (x, z); they anticommute when x1 z2 + z1 x2 is odd.
const labels = (k: number) => Array.from({ length: 4 ** k }, (_, i) => i);
const bitsOf = (i: number, k: number) => { const x = [], z = []; for (let q = 0; q < k; q++) { x.push((i >> (2 * q)) & 1); z.push((i >> (2 * q + 1)) & 1); } return { x, z }; };
const anti = (a: number, b: number, k: number) => {
  const A = bitsOf(a, k), B = bitsOf(b, k); let s = 0;
  for (let q = 0; q < k; q++) s += A.x[q] * B.z[q] + A.z[q] * B.x[q];
  return s % 2;
};
const weight = (a: number, k: number) => { const A = bitsOf(a, k); let w = 0; for (let q = 0; q < k; q++) w += (A.x[q] | A.z[q]); return w; };
const weights = (eigen: number[], k: number) => labels(k).map(a => labels(k).reduce((t, b) => t + (anti(a, b, k) ? -1 : 1) * eigen[b], 0) / 4 ** k);

test('one qubit: the inverse of D_eps has weights summing to 1 and l1 cost (3 - f)/(2 f)', () => {
  for (const eps of [0.0005, 0.001, 0.002, 0.3]) {
    const f = 1 - eps;
    const q = weights([1, 1 / f, 1 / f, 1 / f].map((v, i) => v), 1);
    // Label order i = x + 2 z gives I, X, Z, Y; the eigenvalues are equal on all non-identity Paulis, so the order does not matter.
    near(q.reduce((t, x) => t + x, 0), 1, 1e-12);
    near(q.reduce((t, x) => t + Math.abs(x), 0), gammaOne(eps), 1e-12);
    near(gammaOne(eps), (3 - f) / (2 * f), 1e-12);
  }
});

test('the signed Pauli mixture undoes the depolarizing channel on a mixed state, using matrices from quantum.ts', () => {
  const eps = 0.2, f = 1 - eps;
  const rho: Matrix = [[c(0.7), c(0.1, -0.2)], [c(0.1, 0.2), c(0.3)]];
  const half: Matrix = [[c(0.5), c(0)], [c(0), c(0.5)]];
  const noisy = add(scaleM(rho, 1 - eps), half, eps); // tr(rho) = 1
  const qI = (1 + 3 / f) / 4, qP = (1 - 1 / f) / 4;
  let back = scaleM(noisy, qI);
  for (const P of [X, Y, Z]) back = add(back, conjP(P, noisy), qP);
  back.forEach((row, i) => row.forEach((x, j) => { near(x.re, rho[i][j].re, 1e-12); near(x.im, rho[i][j].im, 1e-12); }));
});

test('two qubits, one layer: l1 cost of the full inverse is gamma^2, and three qubits gamma^3', () => {
  for (const eps of [0.001, 0.05]) for (const k of [2, 3]) {
    const f = 1 - eps;
    const eigen = labels(k).map(a => (weight(a, k) === 0 ? 1 : 1 / f ** weight(a, k))); // product channel: f per non-identity site
    const q = weights(eigen, k);
    near(q.reduce((t, x) => t + x, 0), 1, 1e-11);
    near(q.reduce((t, x) => t + Math.abs(x), 0), gammaOne(eps) ** k, 1e-11);
  }
});

test('many layers inverted one by one: cost multiplies as gamma^(nD) and overhead is its square', () => {
  for (const n of qubitOptions) for (const D of depthOptions) for (const e of errorOptions) {
    const r = limits(n, D, e), eps = Number(e), f = 1 - eps;
    const perLayer = (3 - f) / (2 * f);
    near(Math.log10(perLayer) * Number(n) * Number(D), r.log10Total, 1e-12);
    near(r.log10Overhead, 2 * r.log10Total, 1e-12);
    near(r.clean, Math.exp(Number(n) * Number(D) * Math.log(f)), 1e-12);
    near(r.depthFactor, f ** -Number(D), 1e-12);
  }
});

test('shots for +-0.01 at 95%: 2 gamma_tot^2 ln(2/0.05) / 0.01^2', () => {
  const r = limits('10', '10', '0.001');
  const direct = 2 * (gammaOne(0.001) ** 100) ** 2 * Math.log(40) / 1e-4;
  near(10 ** r.log10Shots, direct, 1e-9);
});

test('deepest circuit with overhead at most 10^6: that depth passes, the next fails', () => {
  for (const n of qubitOptions) for (const e of errorOptions) {
    const r = limits(n, '10', e), eps = Number(e);
    const over = (D: number) => (gammaOne(eps) ** (Number(n) * D)) ** 2;
    assert.ok(over(r.maxDepth) <= 1e6 * (1 + 1e-9), 'depth ok');
    assert.ok(over(r.maxDepth + 1) > 1e6, 'next depth too costly');
  }
});

test('Takagi Theorem 3 depth factor grows by 1/(1 - eps) per layer, checked for the lab values', () => {
  near(limits('50', '20', '0.002').depthFactor / limits('50', '10', '0.002').depthFactor, (1 - 0.002) ** -10, 1e-12);
});

test('printed values: the default setting', () => {
  const o = out(defaults(mathLab));
  assert.equal(o['Qubit layers n × D'], '5000');
  near(Number(o['Raw spread-depth factor (1 − ε)^(−D) (Takagi et al. Theorem 3, prefactor dropped)']), (1 - 0.001) ** -50, 0.0005);
  assert.equal(o['Sufficient shot-budget factor γ^(2nD) (layers inverted one by one)'], '3.28 × 10^6');
  assert.equal(o['Cancellation cost per qubit layer γ = (2 + ε) / (2(1 − ε))'], '1.001502');
  assert.equal(o['Chance a run has no depolarizing event, (1 − ε)^(nD)'], '0.006721');
  // independent: gamma = 2.001 / 1.998, overhead = gamma^10000
  near(Math.log10((2.001 / 1.998) ** 10000), 6.516047, 1e-6);
});

test('guess answer matches the lab and the largest overhead stays finite', () => {
  assert.equal(guess.answer, 2);
  assert.match(guess.question, /range-based sufficient shot budget/);
  assert.match(guess.why, /not.*required shot/i);
  const o = out({ qubits: '200', depth: '100', error: '0.002' });
  assert.ok(Object.values(o).every(v => !v.includes('Infinity') && !v.includes('NaN')));
});

test('sci formatting and input errors', () => {
  assert.equal(sci(6), '1.00 × 10^6');
  assert.equal(sci(5.9999999), '1.00 × 10^6');
  assert.equal(sci(0), '1');
  assert.throws(() => limits('7', '10', '0.001'), InputError);
  assert.throws(() => limits('10', '10', '0.5'), InputError);
});
