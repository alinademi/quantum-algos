// A one-qubit toy for error mitigation. L layers, each an X gate followed by
// depolarizing noise D(rho) = (1-lam) rho + lam I/2. L is even, so the ideal
// circuit returns |0> and the ideal readout <Z> is exactly 1.
// Zero-noise extrapolation folds each gate X into X X X (scale c = 3) or five
// copies (c = 5). Probabilistic error cancellation inverts D with signed Pauli terms.
import { makeGuess } from '../guess.ts';
import { defaults, runMathLab, InputError, type MathLab } from './math-lab.ts';
import { c, X, Y, Z, I, matMul, dagger, type Matrix } from '../quantum.ts';

export const layerOptions = [2, 10, 20, 50, 100, 200] as const;
export const noiseOptions = ['0.2', '0.5', '1', '2', '10'] as const; // percent
export const scales = [1, 3, 5] as const;

const zero = (): Matrix => [[c(0), c(0)], [c(0), c(0)]];
const combine = (terms: [number, Matrix][]): Matrix =>
  terms.reduce((acc, [k, m]) => acc.map((row, i) => row.map((x, j) => c(x.re + k * m[i][j].re, x.im + k * m[i][j].im))), zero());
const conj = (u: Matrix, rho: Matrix) => matMul(matMul(u, rho), dagger(u));

/** Depolarizing channel with parameter lam: rho -> (1-lam) rho + lam I/2. */
export const depolarize = (rho: Matrix, lam: number): Matrix =>
  combine([[1 - lam, rho], [lam / 2 * (rho[0][0].re + rho[1][1].re), I]]);

/** Expectation of Z after `gates` noisy X gates, starting in |0>. */
export function noisyZ(gates: number, lam: number): number {
  let rho: Matrix = [[c(1), c(0)], [c(0), c(0)]];
  for (let k = 0; k < gates; k++) rho = depolarize(conj(X, rho), lam);
  return rho[0][0].re - rho[1][1].re;
}

/** Quasi-probabilities of the inverse of D on the Paulis I, X, Y, Z. */
export function inverseTerms(lam: number): { q: [number, number, number, number]; gamma: number } {
  const f = 1 - lam; // D scales every non-identity Pauli by f
  const qI = (1 + 3 / f) / 4, qP = (1 - 1 / f) / 4;
  const q: [number, number, number, number] = [qI, qP, qP, qP];
  return { q, gamma: q.reduce((s, x) => s + Math.abs(x), 0) };
}

/** Apply the signed Pauli combination to a matrix (the inverse of D). */
export function applyInverse(rho: Matrix, lam: number): Matrix {
  const { q } = inverseTerms(lam);
  return combine([[q[0], rho], [q[1], conj(X, rho)], [q[2], conj(Y, rho)], [q[3], conj(Z, rho)]]);
}

/** Exact mean of the PEC estimator over L noisy layers, each followed by the inverse map. */
export function pecMean(layers: number, lam: number): number {
  let rho: Matrix = [[c(1), c(0)], [c(0), c(0)]];
  for (let k = 0; k < layers; k++) rho = applyInverse(depolarize(conj(X, rho), lam), lam);
  return rho[0][0].re - rho[1][1].re;
}

/** Richardson weights at zero for the nodes 1, 3, 5. */
export function richardsonWeights(nodes: readonly number[]): number[] {
  return nodes.map((a, i) => nodes.reduce((w, b, j) => (j === i ? w : w * (0 - b) / (a - b)), 1));
}

export function mitigation(layers: number, percent: string) {
  if (!layerOptions.some(n => n === layers) || !noiseOptions.some(n => n === percent))
    throw new InputError('Choose a listed number of layers and noise level.');
  const lam = Number(percent) / 100;
  const noisy = scales.map(s => noisyZ(s * layers, lam));
  const w = richardsonWeights(scales);
  const zne = w.reduce((s, wi, i) => s + wi * noisy[i], 0);
  const { gamma } = inverseTerms(lam);
  return {
    lam, noisy, w, zne,
    varianceFactor: w.reduce((s, x) => s + x * x, 0),
    gamma, gammaTotal: gamma ** layers, overhead: gamma ** (2 * layers),
    pec: pecMean(layers, lam),
  };
}

const f6 = (x: number) => (Math.abs(x) < 5e-7 ? 0 : x).toFixed(6);
const sig = (x: number) => (x >= 1e5 ? x.toExponential(3).replace('e+', ' × 10^') : x.toFixed(x >= 100 ? 0 : 3));

export const mathLab: MathLab = {
  controls: [
    { key: 'layers', label: 'Number of noisy layers L', initial: '20', options: layerOptions.map(n => ({ value: String(n), label: String(n) })) },
    { key: 'noise', label: 'Depolarizing noise λ after each gate', initial: '1', options: noiseOptions.map(n => ({ value: n, label: n + '%' })) },
  ],
  run: ({ layers, noise }) => {
    const r = mitigation(Number(layers), noise);
    return [
      { label: 'Circuit', value: layers + ' X gates on one qubit, each followed by depolarizing noise λ = ' + noise + '%. Start |0⟩, read Z.' },
      { label: 'Ideal ⟨Z⟩', value: '1' },
      { label: 'Noisy ⟨Z⟩, scale 1', value: f6(r.noisy[0]) },
      { label: 'Noisy ⟨Z⟩, scale 3 (folded)', value: f6(r.noisy[1]) },
      { label: 'Noisy ⟨Z⟩, scale 5 (folded)', value: f6(r.noisy[2]) },
      { label: 'Unmitigated bias', value: f6(r.noisy[0] - 1) },
      { label: 'ZNE estimate (Richardson, scales 1, 3, 5)', value: f6(r.zne) },
      { label: 'ZNE bias', value: f6(r.zne - 1) },
      { label: 'ZNE variance factor (equal shots per scale)', value: f6(r.varianceFactor) },
      { label: 'PEC cost per gate γ', value: f6(r.gamma) },
      { label: 'PEC mean of the estimator', value: f6(r.pec) },
      { label: 'PEC total γ^L', value: sig(r.gammaTotal) },
      { label: 'PEC sufficient shot-budget factor γ^(2L)', value: sig(r.overhead) },
      { label: 'Precision', value: 'Exact expected values, rounded to six decimal places. No shots are drawn.' },
    ];
  },
};

const choices = ['About the same', 'About 2 times', 'About 20 times', 'About 1000 times'] as const;
const nominal = [1, 2, 20, 1000];
const ask = mitigation(100, '1').overhead;
const nearest = nominal.reduce((best, v, i) => (Math.abs(Math.log(ask / v)) < Math.abs(Math.log(ask / nominal[best])) ? i : best), 0);
export const guess = makeGuess({
  question: 'A circuit has 100 noisy layers with 1% depolarizing noise each. Probabilistic error cancellation removes the bias. By what factor does the range-based sufficient shot budget grow compared with the same noiseless bound?',
  choices, answer: nearest,
  why: 'Set L = 100 and noise = 1%. The sufficient shot-budget factor γ^(2L) is about 20. At L = 200 it is about 410. This is not a required shot ratio.',
});

export { defaults, runMathLab };
