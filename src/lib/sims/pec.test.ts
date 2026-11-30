import test from 'node:test';
import assert from 'node:assert/strict';
import { c, X, Y, Z, I, matVec, inner, type Matrix, type State } from '../quantum.ts';
import { mathLab, guess, pec, run, gammaOf, fidelities, keep, modelRates, profiles, models, layerOptions, totalOptions, DELTA, EPSILON, type Rates } from './pec.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const near = (a: number, b: number, tol = 1e-10) => assert.ok(Math.abs(a - b) <= tol, a + ' != ' + b);
const out = (v: Record<string, string>) => Object.fromEntries(runMathLab(mathLab, v).map(r => [r.label, r.value]));
const paulis: Matrix[] = [X, Y, Z];
const S2 = Math.SQRT1_2;
const plus: State = [c(S2), c(S2)];

// Independent construction 1: closed form. Z-type and Y-type errors flip the sign of the X average, X errors do not.
// A generator P_k with rate lam_k multiplies <X> by exp(-2 lam_k) when P_k anticommutes with X (Y and Z), and by 1 when it commutes (X).
const fx = (l: Rates) => Math.exp(-2 * (l[1] + l[2]));

test('one layer: <X> shrinks by exp(-2(lam_Y + lam_Z)); the Pauli fidelities match log f = -2 M lam', () => {
  const l: Rates = [0.01, 0.02, 0.03];
  const f = fidelities(l);
  near(f[0], Math.exp(-2 * 0.05)); near(f[1], Math.exp(-2 * 0.04)); near(f[2], Math.exp(-2 * 0.03));
  near(run(1, l), fx(l));
  // symplectic matrix M: row for Pauli b, column for generator k, 1 if they anticommute
  const M = [[0, 1, 1], [1, 0, 1], [1, 1, 0]];
  f.forEach((fb, b) => near(Math.log(fb), -2 * M[b].reduce((t, m, k) => t + m * l[k], 0)));
});

test('independent check of the channel: enumerate the Pauli error combinations on a pure state', () => {
  const l: Rates = [0.02, 0.01, 0.03];
  // each generator acts with chance 1 - w_k; the state |+> is an eigenstate of X, so the final <X> is the product of signs
  let mean = 0;
  for (let m = 0; m < 8; m++) {
    let p = 1, v: State = plus;
    for (let k = 0; k < 3; k++) {
      const on = (m >> k) & 1, w = keep(l[k]);
      p *= on ? 1 - w : w;
      if (on) v = matVec(paulis[k], v);
    }
    mean += p * inner(v, matVec(X, v)).re;
  }
  near(mean, fx(l));
  near(mean, run(1, l));
});

test('the inverse has cost gamma = exp(2 sum lam) and each factor has a negative weight', () => {
  for (const l of [[0.003, 0.003, 0.003], [0.001, 0.001, 0.008], [0.01, 0, 0.02]] as Rates[]) {
    near(gammaOf(l), Math.exp(2 * (l[0] + l[1] + l[2])), 1e-12);
  }
  for (const lam of [0.001, 0.01, 0.05]) {
    const w = keep(lam);
    near(w / (2 * w - 1) + (-(1 - w) / (2 * w - 1)), 1, 1e-12); // trace preserving: weights sum to 1
    near(Math.abs(w / (2 * w - 1)) + Math.abs((1 - w) / (2 * w - 1)), Math.exp(2 * lam), 1e-12);
  }
});

test('exact model: PEC mean is the ideal value 1 for every lab setting', () => {
  for (const p of profiles) for (const L of layerOptions) for (const t of totalOptions) near(pec(p.value, L, t, 'exact').pecMean, 1, 1e-9);
});

test('model error: the mean is (f_true / f_model)^L for every profile, layer count, total rate and model', () => {
  for (const p of profiles) for (const m of models) for (const L of layerOptions) for (const t of totalOptions) {
    const sum = Number(t), truth = p.split.map(x => x * sum) as Rates;
    const learned = modelRates(m.value, truth);
    const want = (fx(truth) / fx(learned)) ** Number(L);
    near(pec(p.value, L, t, m.value).pecMean, want, 1e-9);
    near(pec(p.value, L, t, m.value).raw, fx(truth) ** Number(L), 1e-12);
  }
});

test('exact enumeration of the sampled estimator over 2 layers: unbiased and bounded by gamma^L', () => {
  const truth: Rates = [0.01, 0.02, 0.03], model: Rates = [0.012, 0.015, 0.025];
  for (const useModel of [truth, model]) {
    const gamma = gammaOf(useModel), L = 2;
    let mean = 0, second = 0, maxAbs = 0, totalP = 0;
    // per layer: 3 true-noise coins and 3 mitigation coins -> 6 coins; two layers -> 12 coins
    for (let m = 0; m < 1 << 12; m++) {
      let p = 1, sign = 1, v: State = plus;
      for (let layer = 0; layer < L; layer++) {
        v = matVec(X, v); // the X gate
        for (let k = 0; k < 3; k++) { // true noise
          const on = (m >> (layer * 6 + k)) & 1, w = keep(truth[k]);
          p *= on ? 1 - w : w; if (on) v = matVec(paulis[k], v);
        }
        for (let k = 0; k < 3; k++) { // sampled inverse: P_k with chance 1 - w_hat, sign -1 each time
          const on = (m >> (layer * 6 + 3 + k)) & 1, w = keep(useModel[k]);
          p *= on ? 1 - w : w; if (on) { v = matVec(paulis[k], v); sign = -sign; }
        }
      }
      const sample = gamma ** L * sign * inner(v, matVec(X, v)).re;
      totalP += p; mean += p * sample; second += p * sample * sample; maxAbs = Math.max(maxAbs, Math.abs(sample));
    }
    near(totalP, 1);
    // sampling the inverse uses the probabilities w_hat and 1 - w_hat, which sum to one; each sample is multiplied by gamma and the signs
    near(mean, (fx(truth) / fx(useModel)) ** L, 1e-9);
    assert.ok(maxAbs <= gamma ** L + 1e-12);
    assert.ok(second <= gamma ** (2 * L) + 1e-12);
    assert.ok(Math.abs(mean - run(L, truth, useModel)) < 1e-9);
  }
});

test('with the exact model the estimator mean is 1 and the cost is exp(4 L sum lam) in shots', () => {
  for (const L of layerOptions) for (const t of totalOptions) {
    const r = pec('equal', L, t, 'exact');
    near(r.overhead, Math.exp(4 * Number(L) * Number(t)), 1e-9 * r.overhead);
    near(r.gamma, Math.exp(2 * Number(t)), 1e-12);
  }
  // the cost depends on the total rate, not on how it is split among X, Y and Z
  near(pec('equal', '100', '0.01', 'exact').overhead, pec('mostz', '100', '0.01', 'exact').overhead, 1e-9);
});

test('shots for +-0.01 at 95%: Hoeffding bound with samples in [-gamma^L, gamma^L]', () => {
  const r = pec('equal', '100', '0.01', 'exact');
  const g = Math.exp(0.02) ** 100; // exp(2) = 7.389
  assert.equal(r.shots, Math.ceil(2 * g * g * Math.log(2 / DELTA) / (EPSILON * EPSILON)));
  // Hoeffding: P(|mean - mu| >= eps) <= 2 exp(-2 N eps^2 / (2 g)^2)
  const bound = 2 * Math.exp(-2 * r.shots * EPSILON ** 2 / (2 * g) ** 2);
  assert.ok(bound <= DELTA + 1e-12);
});

test('numbers quoted in the lesson', () => {
  const guessCase = pec('equal', '100', '0.01', 'low10');
  assert.equal(guessCase.pecMean.toFixed(2), '0.88');
  near(guessCase.pecMean, Math.exp(-2 * (2 / 3) * 0.01 * 0.1 * 100), 1e-9); // exp(-0.13333) = 0.8752
  assert.equal(guessCase.raw.toFixed(2), '0.26');
  assert.equal(guess.choices[guess.answer], 'About 0.88');
  assert.equal(pec('equal', '100', '0.01', 'exact').overhead.toFixed(1), '54.6');
  assert.equal(pec('equal', '100', '0.01', 'low10').overhead.toFixed(1), '36.6');
  assert.equal(pec('equal', '100', '0.01', 'high10').pecMean.toFixed(2), '1.14');
  assert.equal(pec('equal', '100', '0.01', 'missz').pecMean.toFixed(2), '0.51');
});

test('worked example in the lesson: one Z generator with lambda = 0.05', () => {
  const l: Rates = [0, 0, 0.05], w = keep(0.05);
  assert.equal((1 - w).toFixed(4), '0.0476'); // chance of a Z
  assert.equal(fx(l).toFixed(3), '0.905'); // the X average shrinks to this
  assert.equal((w / (2 * w - 1)).toFixed(3), '1.053');
  assert.equal((-(1 - w) / (2 * w - 1)).toFixed(3), '-0.053');
  assert.equal(gammaOf(l).toFixed(3), '1.105');
  near(gammaOf(l), (w + (1 - w)) / (2 * w - 1), 1e-12);
  // independent check: mean of sign * gamma * outcome over the two branches is the ideal value 1
  const mean = w * gammaOf(l) * fx(l) + (1 - w) * gammaOf(l) * (-1) * (-fx(l));
  near(mean, 1, 1e-12);
  near(run(1, l, l), 1, 1e-12);
});

test('gamma for a single depolarizing-like layer agrees with the Pauli-fidelity inverse to first order', () => {
  // equal rates lam each: Pauli fidelity f = exp(-4 lam); the optimal single-gate cost is (3 - f)/(2 f); the product form is exp(6 lam) = f^(-3/2)
  for (const lam of [0.0005, 0.002, 0.005]) {
    const f = Math.exp(-4 * lam), optimal = (3 - f) / (2 * f), product = gammaOf([lam, lam, lam]);
    assert.ok(product >= optimal - 1e-15);
    assert.ok(product - optimal < 20 * lam * lam);
  }
});

test('lab rows parse and stay finite for every setting', () => {
  for (const p of profiles) for (const m of models) for (const L of layerOptions) for (const t of totalOptions)
    for (const row of runMathLab(mathLab, { profile: p.value, layers: L, total: t, model: m.value })) assert.ok(!/NaN|Infinity/.test(row.value), row.label);
  const rows = out({ profile: 'equal', layers: '100', total: '0.01', model: 'exact' });
  assert.equal(rows['Ideal ⟨X⟩'], '1');
  assert.equal(rows['Mean of the PEC estimator'], '1.000000');
});

test('rejects settings outside the listed options', () => {
  for (const control of mathLab.controls) assert.throws(() => runMathLab(mathLab, { ...defaults(mathLab), [control.key]: 'invalid' }), InputError);
  assert.throws(() => pec('equal', '7', '0.01', 'exact'), InputError);
});

void I;
