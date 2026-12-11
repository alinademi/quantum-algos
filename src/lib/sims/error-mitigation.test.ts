import test from 'node:test';
import assert from 'node:assert/strict';
import { c, X, Y, Z, I, matMul, dagger, type Matrix } from '../quantum.ts';
import { mathLab, guess, mitigation, layerOptions, noiseOptions, richardsonWeights, inverseTerms, applyInverse, depolarize } from './error-mitigation.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const near = (a: number, b: number, tol = 1e-9) => assert.ok(Math.abs(a - b) <= tol, a + ' != ' + b);
const out = (v: Record<string, string>) => Object.fromEntries(runMathLab(mathLab, v).map(r => [r.label, r.value]));
const paulis = [I, X, Y, Z];
const conj = (u: Matrix, r: Matrix) => matMul(matMul(u, r), dagger(u));
const add = (a: Matrix, b: Matrix, k = 1): Matrix => a.map((row, i) => row.map((x, j) => c(x.re + k * b[i][j].re, x.im + k * b[i][j].im)));
const scaleM = (a: Matrix, k: number): Matrix => a.map(row => row.map(x => c(k * x.re, k * x.im)));
const dm = (m: number[][][]): Matrix => m.map(r => r.map(([re, im]) => c(re, im)));

// Independent channel: Pauli mixture (1-3p/4) rho + (p/4)(X rho X + Y rho Y + Z rho Z) with p = lam.
function pauliDepol(rho: Matrix, lam: number): Matrix {
  let out = scaleM(rho, 1 - 3 * lam / 4);
  for (const P of [X, Y, Z]) out = add(out, conj(P, rho), lam / 4);
  return out;
}
const zExp = (r: Matrix) => r[0][0].re - r[1][1].re;
const ket0: Matrix = dm([[[1, 0], [0, 0]], [[0, 0], [0, 0]]]);

test('noisy <Z> equals (1-lam)^gates, checked against the Pauli-mixture channel', () => {
  for (const pct of noiseOptions) for (const L of layerOptions) {
    const lam = Number(pct) / 100;
    const r = mitigation(L, pct);
    [1, 3, 5].forEach((s, i) => near(r.noisy[i], (1 - lam) ** (s * L), 1e-12));
  }
  // direct density matrix evolution with the Pauli mixture for a few gate counts
  for (const lam of [0.001, 0.1]) for (const g of [1, 2, 6, 10]) {
    let rho = ket0;
    for (let k = 0; k < g; k++) rho = pauliDepol(conj(X, rho), lam);
    // X flips each time: ideal Z = (-1)^g, scaled by (1-lam)^g
    near(zExp(rho), ((-1) ** g) * (1 - lam) ** g, 1e-12);
  }
});

test('depolarizing in the sim equals the Pauli mixture and keeps trace one', () => {
  const rho = dm([[[0.7, 0], [0.1, -0.2]], [[0.1, 0.2], [0.3, 0]]]);
  for (const lam of [0, 0.2, 1]) {
    const a = depolarize(rho, lam), b = pauliDepol(rho, lam);
    a.forEach((row, i) => row.forEach((x, j) => { near(x.re, b[i][j].re); near(x.im, b[i][j].im); }));
    near(a[0][0].re + a[1][1].re, 1);
  }
});

test('Richardson weights for nodes 1, 3, 5 are 15/8, -5/4, 3/8 and sum to one', () => {
  const w = richardsonWeights([1, 3, 5]);
  near(w[0], 15 / 8); near(w[1], -5 / 4); near(w[2], 3 / 8);
  near(w[0] + w[1] + w[2], 1);
  near(w.reduce((s, x) => s + x * x, 0), 334 / 64);
  for (const k of [0, 1, 2]) near(w.reduce((s, x, i) => s + x * [1, 3, 5][i] ** k, 0), k === 0 ? 1 : 0); // exact for polynomials of degree 2
});

test('ZNE estimate equals 15/8 r - 5/4 r^3 + 3/8 r^5 with r = (1-lam)^L and is biased', () => {
  for (const pct of noiseOptions) for (const L of layerOptions) {
    const r = (1 - Number(pct) / 100) ** L;
    const est = 15 / 8 * r - 5 / 4 * r ** 3 + 3 / 8 * r ** 5;
    near(mitigation(L, pct).zne, est, 1e-12);
    if (r < 0.999) assert.ok(Math.abs(est - 1) > 1e-12); // never exactly unbiased for exponential decay
    if (r < 1) assert.ok(est <= 1 + 1e-12 || r === 1);
  }
});

test('the quasi-probability inverse undoes depolarizing and gamma = (2+lam)/(2(1-lam))', () => {
  const states = [ket0, dm([[[0.5, 0], [0.5, 0]], [[0.5, 0], [0.5, 0]]]), dm([[[0.25, 0], [0, -0.4]], [[0, 0.4], [0.75, 0]]])];
  for (const pct of noiseOptions) {
    const lam = Number(pct) / 100;
    const { q, gamma } = inverseTerms(lam);
    near(q.reduce((s, x) => s + x, 0), 1); // trace preserving
    near(gamma, (2 + lam) / (2 * (1 - lam)));
    for (const rho of states) {
      // build the combination by hand from quantum.ts Paulis and apply to the independently noised state
      const noised = pauliDepol(rho, lam);
      let back = scaleM(noised, 0);
      paulis.forEach((P, i) => { back = add(back, conj(P, noised), q[i]); });
      back.forEach((row, i) => row.forEach((x, j) => { near(x.re, rho[i][j].re, 1e-10); near(x.im, rho[i][j].im, 1e-10); }));
      const viaSim = applyInverse(noised, lam);
      viaSim.forEach((row, i) => row.forEach((x, j) => { near(x.re, rho[i][j].re, 1e-10); near(x.im, rho[i][j].im, 1e-10); }));
    }
    assert.ok(q[1] < 0 && q[1] === q[2] && q[2] === q[3]); // negative weights are the cost
  }
});

test('PEC: exact enumeration of signed Pauli sequences is unbiased and bounded by gamma^L', () => {
  for (const pct of ['10', '2']) {
    const lam = Number(pct) / 100, L = 2;
    const { q, gamma } = inverseTerms(lam);
    let mean = 0, mean2 = 0, maxAbs = 0;
    for (let a = 0; a < 4; a++) for (let b = 0; b < 4; b++) {
      // gate, noise, inserted Pauli, gate, noise, inserted Pauli (independent Pauli-mixture noise)
      let rho = ket0;
      rho = conj(paulis[a], pauliDepol(conj(X, rho), lam));
      rho = conj(paulis[b], pauliDepol(conj(X, rho), lam));
      const prob = Math.abs(q[a] * q[b]) / gamma ** L, sign = Math.sign(q[a] * q[b]);
      // A measured Z outcome is ±1, not its conditional mean.
      for (const outcome of [1, -1]) {
        const chance = (1 + outcome * zExp(rho)) / 2;
        const sample = gamma ** L * sign * outcome;
        mean += prob * chance * sample; mean2 += prob * chance * sample ** 2;
        maxAbs = Math.max(maxAbs, Math.abs(sample));
      }
    }
    near(mean, 1, 1e-10);
    assert.ok(maxAbs <= gamma ** L + 1e-12);
    near(mean2, gamma ** (2 * L), 1e-10);
    near(mean2 - mean * mean, gamma ** (2 * L) - 1, 1e-10); // noiseless Z is deterministic, variance 0
    near(mitigation(L, pct).pec, 1, 1e-10);
  }
});

test('PEC mean is the ideal value for every lab setting', () => {
  for (const pct of noiseOptions) for (const L of layerOptions) near(mitigation(L, pct).pec, 1, 1e-6);
});

test('worked example in the lesson: L = 2, lambda = 10%', () => {
  const r = mitigation(2, '10');
  near(r.noisy[0], 0.81, 1e-12); near(r.noisy[1], 0.9 ** 6, 1e-12); near(r.noisy[2], 0.9 ** 10, 1e-12);
  near(r.zne, 1.875 * 0.81 - 1.25 * 0.531441 + 0.375 * 0.3486784401, 1e-12);
  assert.equal(r.zne.toFixed(4), '0.9852');
  near(r.gamma, 2.1 / 1.8, 1e-12);
  assert.equal(r.gamma.toFixed(4), '1.1667');
  assert.equal(r.overhead.toFixed(3), (1.1666666666666667 ** 4).toFixed(3));
  assert.equal(r.overhead.toFixed(2), '1.85');
});

test('depth growth: overhead is exp(2 L ln gamma); numbers quoted in the lesson', () => {
  const g = 2.01 / 1.98;
  near(mitigation(100, '1').overhead, Math.exp(200 * Math.log(g)), 1e-6 * mitigation(100, '1').overhead);
  assert.equal(mitigation(100, '1').overhead.toFixed(1), (g ** 200).toFixed(1));
  assert.ok(mitigation(100, '1').overhead > 19 && mitigation(100, '1').overhead < 21);
  assert.ok(mitigation(200, '1').overhead > 400 && mitigation(200, '1').overhead < 420);
  assert.ok(mitigation(20, '1').overhead > 1.8 && mitigation(20, '1').overhead < 1.9);
  // monotone in L and in noise
  for (const pct of noiseOptions) for (let i = 1; i < layerOptions.length; i++)
    assert.ok(mitigation(layerOptions[i], pct).overhead > mitigation(layerOptions[i - 1], pct).overhead);
});

test('guess answer is computed from the lab and matches an independent value', () => {
  const g = 2.01 / 1.98;
  const independent = g ** 200; // about 20.2
  assert.equal(guess.choices[guess.answer], 'About 20 times');
  assert.match(guess.question, /range-based sufficient shot budget/);
  assert.match(guess.why, /not.*required shot/i);
  assert.ok(independent > 19 && independent < 21);
  const rows = out({ layers: '100', noise: '1' });
  assert.ok(Math.abs(Number(rows['PEC sufficient shot-budget factor γ^(2L)']) - independent) < 0.01);
});

test('lab rows parse for every setting and ZNE variance factor is 334/64', () => {
  for (const pct of noiseOptions) for (const L of layerOptions) {
    const rows = out({ layers: String(L), noise: pct });
    near(Number(rows['ZNE variance factor (equal shots per scale)']), 5.21875, 1e-6);
    assert.ok(Number.isFinite(Number(rows['Noisy ⟨Z⟩, scale 1'])));
    near(Number(rows['PEC mean of the estimator']), 1, 1e-6);
    assert.equal(rows['Ideal ⟨Z⟩'], '1');
  }
});

test('rejects settings outside the listed options', () => {
  for (const control of mathLab.controls) assert.throws(() => runMathLab(mathLab, { ...defaults(mathLab), [control.key]: 'invalid' }), InputError);
  assert.throws(() => mitigation(3, '1'), InputError);
});
