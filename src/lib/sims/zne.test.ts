import test from 'node:test';
import assert from 'node:assert/strict';
import { c, X, Y, Z, I, matMul, dagger, matVec, inner, type Matrix, type State } from '../quantum.ts';
import { mathLab, guess, zne, noisyValue, richardsonWeights, estimatorStd, extrapolate, noiseTypes, methods, decayOptions, shotOptions, READOUT_FLIP } from './zne.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const near = (a: number, b: number, tol = 1e-12) => assert.ok(Math.abs(a - b) <= tol, a + ' != ' + b);
const out = (v: Record<string, string>) => Object.fromEntries(runMathLab(mathLab, v).map(r => [r.label, r.value]));
const S2 = Math.SQRT1_2;

// Independent construction: pure-state trajectories. A channel with Kraus operators K_i maps |v><v| to the sum of K_i|v><v|K_i^†.
// The expectation of O is then the sum over branches of <v|K_i^† O K_i|v>.
const expect = (kraus: Matrix[], v: State, O: Matrix) =>
  kraus.reduce((t, K) => { const w = matVec(K, v); return t + inner(w, matVec(O, w)).re; }, 0);
const sc = (m: Matrix, k: number): Matrix => m.map(r => r.map(x => c(k * x.re, k * x.im)));
const plus = (a: Matrix, b: Matrix): Matrix => a.map((r, i) => r.map((x, j) => c(x.re + b[i][j].re, x.im + b[i][j].im)));

// depolarizing with Bloch factor f: Kraus sqrt(1 - 3p/4) I and sqrt(p/4) X, Y, Z with p = 1 - f
const depolKraus = (f: number): Matrix[] => { const p = 1 - f; return [sc(I, Math.sqrt(1 - 3 * p / 4)), ...[X, Y, Z].map(P => sc(P, Math.sqrt(p / 4)))]; };
const dampKraus = (f: number): Matrix[] => [[[c(1), c(0)], [c(0), c(Math.sqrt(f))]], [[c(0), c(Math.sqrt(1 - f))], [c(0), c(0)]]];
const pauliKraus = (u: number, v: number): Matrix[] => [
  sc(I, Math.sqrt((1 + 2 * u + v) / 4)), sc(X, Math.sqrt((1 - v) / 4)), sc(Y, Math.sqrt((1 - v) / 4)), sc(Z, Math.sqrt((1 - 2 * u + v) / 4))];
const ket0: State = [c(1), c(0)], ket1: State = [c(0), c(1)];
const tilted: State = [c(Math.cos(Math.PI / 8)), c(Math.sin(Math.PI / 8))];
const XZ: Matrix = plus(sc(X, S2), sc(Z, S2));

test('noisy averages match independent channels and closed forms for every noise type, decay and scale', () => {
  for (const s of decayOptions.map(Number)) for (const k of [1, 2, 3]) {
    const f = s ** k;
    near(noisyValue('depol', s, k), expect(depolKraus(f), ket0, Z), 1e-12);
    near(noisyValue('depol', s, k), f, 1e-12);
    near(noisyValue('damp', s, k), expect(dampKraus(f), ket1, Z), 1e-12);
    near(noisyValue('damp', s, k), 1 - 2 * f, 1e-12);
    near(noisyValue('dephase', s, k), expect(pauliKraus(s ** (5 * k), f), tilted, XZ), 1e-12);
    near(noisyValue('dephase', s, k), (f + s ** (5 * k)) / 2, 1e-12);
    near(noisyValue('readout', s, k), (1 - 2 * READOUT_FLIP) * f, 1e-12);
    near(noisyValue('readout', s, k), 0.96 * f, 1e-12);
  }
});

test('the Kraus sets used above are trace preserving, so the independent check is a real channel', () => {
  for (const K of [depolKraus(0.7), dampKraus(0.7), pauliKraus(0.7 ** 5, 0.7)]) {
    const total = K.reduce((t, k) => plus(t, matMul(dagger(k), k)), sc(I, 0));
    near(total[0][0].re, 1); near(total[1][1].re, 1); near(total[0][1].re, 0); near(total[1][0].re, 0);
  }
});

test('ideal values are 1, -1, 1, 1 and scale 0 would give them back', () => {
  const want = { depol: 1, damp: -1, dephase: 1, readout: 1 } as const;
  for (const nt of noiseTypes) near(zne(nt.value, '0.7', 'linear', '1000').ideal, want[nt.value], 1e-12);
});

test('Richardson weights: linear 2, -1; quadratic 3, -3, 1; both sum to one and kill the powers below their order', () => {
  const l = richardsonWeights([1, 2]), q = richardsonWeights([1, 2, 3]);
  near(l[0], 2); near(l[1], -1);
  near(q[0], 3); near(q[1], -3); near(q[2], 1);
  near(l.reduce((t, w, i) => t + w * [1, 2][i], 0), 0);
  for (const k of [1, 2]) near(q.reduce((t, w, i) => t + w * [1, 2, 3][i] ** k, 0), 0);
  near(q.reduce((t, w) => t + w * w, 0), 19);
  near(l.reduce((t, w) => t + w * w, 0), 5);
});

test('depolarizing: bias is -(1-s)^2 for the linear fit, -(1-s)^3 for the quadratic fit and 0 for the exponential fit', () => {
  for (const s of decayOptions.map(Number)) {
    near(zne('depol', String(s), 'linear', '1000').bias!, -((1 - s) ** 2), 1e-12);
    near(zne('depol', String(s), 'richardson', '1000').bias!, -((1 - s) ** 3), 1e-12);
    near(zne('depol', String(s), 'exp', '1000').bias!, 0, 1e-12);
  }
});

test('a readout flip that cannot be scaled leaves a bias of -0.04 for the exponential fit', () => {
  for (const s of decayOptions) near(zne('readout', s, 'exp', '1000').bias!, -0.04, 1e-12);
  // the guess: exponential fit returns 0.96, not 1; the quadratic fit gives 0.9341 and the unmitigated value is 0.672
  const r = zne('readout', '0.7', 'exp', '1000');
  near(r.estimate!, 0.96, 1e-12);
  near(zne('readout', '0.7', 'richardson', '1000').estimate!, 3 * 0.672 - 3 * 0.4704 + 0.32928, 1e-12);
  near(r.e[0], 0.672, 1e-12);
});

test('guess answer comes from the sim and matches an independent value of 0.96', () => {
  assert.equal(guess.choices[guess.answer], '0.96');
  near(0.96 * 0.7 * (0.96 * 0.7) / (0.96 * 0.49), 0.96, 1e-12);
});

test('amplitude damping: the exponential fit assumes E goes to 0, so it breaks when the data change sign', () => {
  // s = 0.9: E = -0.8, -0.62: estimate E1^2/E2 = -1.0323 (bias -0.0323)
  near(zne('damp', '0.9', 'exp', '1000').estimate!, 0.64 / -0.62, 1e-12);
  // s = 0.7: E1 = -0.4, E2 = 0.02 have opposite signs; s = 0.5: E1 = 0
  assert.equal(zne('damp', '0.7', 'exp', '1000').estimate, null);
  assert.equal(zne('damp', '0.5', 'exp', '1000').estimate, null);
  assert.equal(extrapolate('exp', [0, 0.5, 0.75]).estimate, null);
  const rows = out({ noise: 'damp', decay: '0.7', method: 'exp', shots: '1000' });
  assert.match(rows['ZNE estimate'], /not defined/);
  // linear fit for E = 1 - 2 s^c: bias is 2(1-s)^2
  near(zne('damp', '0.7', 'linear', '1000').bias!, 2 * 0.09, 1e-12);
});

test('dephasing-dominated noise is not one exponential: every fit keeps a bias', () => {
  for (const s of decayOptions) for (const m of ['linear', 'richardson', 'exp'] as const) assert.ok(zne('dephase', s, m, '1000').bias! < -0.01);
  const sv = 0.7, e1 = (sv + sv ** 5) / 2, e2 = (sv ** 2 + sv ** 10) / 2;
  near(zne('dephase', '0.7', 'exp', '1000').estimate!, e1 * e1 / e2, 1e-12);
});

// Exact standard deviation by summing over the binomial outcomes of every scale.
function binomialPmf(n: number, p: number): number[] {
  const out: number[] = [];
  let logC = 0;
  for (let k = 0; k <= n; k++) {
    if (k > 0) logC += Math.log(n - k + 1) - Math.log(k);
    out.push(p <= 0 ? (k === 0 ? 1 : 0) : p >= 1 ? (k === n ? 1 : 0) : Math.exp(logC + k * Math.log(p) + (n - k) * Math.log(1 - p)));
  }
  return out;
}
function exactStd(f: (v: number[]) => number, e: number[], n: number, scales: number): number {
  const pmfs = e.slice(0, scales).map(x => binomialPmf(n, (1 + x) / 2));
  const mean = (k: number) => 2 * k / n - 1;
  let m1 = 0, m2 = 0;
  const walk = (idx: number, vals: number[], p: number) => {
    if (idx === scales) { const y = f(vals); m1 += p * y; m2 += p * y * y; return; }
    for (let k = 0; k <= n; k++) { const pk = pmfs[idx][k]; if (pk > 1e-15) walk(idx + 1, [...vals, mean(k)], p * pk); }
  };
  walk(0, [], 1);
  return Math.sqrt(m2 - m1 * m1);
}

test('std of the linear fits equals the exact binomial standard deviation', () => {
  for (const s of [0.9, 0.7, 0.5]) {
    const e = [s, s * s, s ** 3];
    const lin = (v: number[]) => 2 * v[0] - v[1];
    near(estimatorStd('linear', e, 40), exactStd(lin, e, 40, 2), 1e-9);
    const quad = (v: number[]) => 3 * v[0] - 3 * v[1] + v[2];
    near(estimatorStd('richardson', e, 20), exactStd(quad, e, 20, 3), 1e-9);
  }
});

test('std of the exponential fit (delta method) is within 8% of the exact value at 2000 shots', () => {
  const e = [0.7, 0.49, 0.343];
  const exact = exactStd(v => v[0] * v[0] / v[1], e, 2000, 2);
  const approx = estimatorStd('exp', e, 2000);
  assert.ok(Math.abs(approx / exact - 1) < 0.08, approx + ' vs ' + exact);
});

test('numbers quoted in the lesson (depolarizing, s = 0.7, 1000 shots per scale)', () => {
  const lin = zne('depol', '0.7', 'linear', '1000'), quad = zne('depol', '0.7', 'richardson', '1000'), ex = zne('depol', '0.7', 'exp', '1000');
  assert.deepEqual(lin.e.map(x => x.toFixed(3)), ['0.700', '0.490', '0.343']);
  assert.equal(lin.estimate!.toFixed(2), '0.91');
  assert.equal(quad.estimate!.toFixed(3), '0.973');
  assert.equal(ex.estimate!.toFixed(3), '1.000');
  assert.equal(lin.rawError.toFixed(2), '-0.30');
  assert.equal(lin.stdRaw.toFixed(3), '0.023');
  assert.equal(lin.stdEst!.toFixed(3), '0.053');
  assert.equal(quad.stdEst!.toFixed(3), '0.111');
  assert.equal(ex.stdEst!.toFixed(3), '0.086');
  assert.equal(lin.rms!.toFixed(3), '0.104');
  assert.equal(quad.rms!.toFixed(3), '0.114');
  assert.equal(lin.rawRms.toFixed(3), '0.301');
  // with 100000 shots the quadratic fit wins on total error
  assert.ok(zne('depol', '0.7', 'richardson', '100000').rms! < zne('depol', '0.7', 'linear', '100000').rms!);
  // with 1000 shots it loses
  assert.ok(quad.rms! > lin.rms!);
  near(lin.weightSquares!, 5); near(quad.weightSquares!, 19);
});

test('std scales as 1/sqrt(N)', () => {
  const a = zne('depol', '0.7', 'linear', '100'), b = zne('depol', '0.7', 'linear', '10000');
  near(a.stdEst! / b.stdEst!, 10, 1e-9);
});

test('lab rows parse and stay finite for every setting', () => {
  for (const nt of noiseTypes) for (const d of decayOptions) for (const m of methods) for (const n of shotOptions) {
    const rows = out({ noise: nt.value, decay: d, method: m.value, shots: n });
    assert.ok(Number.isFinite(Number(rows['Ideal ⟨O⟩'])));
    assert.ok(Number.isFinite(Number(rows['Noisy ⟨O⟩, scale 1'])));
    const est = rows['ZNE estimate'];
    assert.ok(Number.isFinite(Number(est)) || /not defined/.test(est));
    for (const row of runMathLab(mathLab, { noise: nt.value, decay: d, method: m.value, shots: n })) assert.ok(!/NaN|Infinity/.test(row.value), row.label);
  }
});

test('rejects settings outside the listed options', () => {
  for (const control of mathLab.controls) assert.throws(() => runMathLab(mathLab, { ...defaults(mathLab), [control.key]: 'invalid' }), InputError);
  assert.throws(() => zne('depol', '0.8', 'linear', '1000'), InputError);
});

// #402: hand-computed Lagrange weights and exact rational exponential values.
// The implementation was already correct; these counterexamples refute the lesson's old monotonic claim.
test('Richardson spacing can lower the squared weight norm while increasing model bias', () => {
  const cases = [
    { nodes: [1, 2], weights: [2, -1], norm2: 5 },
    { nodes: [1, 3], weights: [3 / 2, -1 / 2], norm2: 5 / 2 },
    { nodes: [1, 2, 3], weights: [3, -3, 1], norm2: 19 },
    { nodes: [1, 3, 5], weights: [15 / 8, -5 / 4, 3 / 8], norm2: 334 / 64 },
  ];
  for (const { nodes, weights, norm2 } of cases) {
    const got = richardsonWeights(nodes);
    got.forEach((w, j) => near(w, weights[j]));
    near(got.reduce((t, w) => t + w * w, 0), norm2);
    for (let k = 0; k < nodes.length; k++) near(got.reduce((t, w, j) => t + w * nodes[j] ** k, 0), k === 0 ? 1 : 0);
  }
  const estimate = (nodes: number[]) => richardsonWeights(nodes).reduce((t, w, j) => t + w * (7 / 10) ** nodes[j], 0);
  near(estimate([1, 2]) - 1, -9 / 100);
  near(estimate([1, 3]) - 1, -243 / 2000);
  const varianceNumerator = (nodes: number[]) => richardsonWeights(nodes).reduce((t, w, j) => t + w * w * (1 - (7 / 10) ** (2 * nodes[j])), 0);
  near(varianceNumerator([1, 2]), 27999 / 10000);
  near(varianceNumerator([1, 3]), 136808775 / 100000000);
});
