// Probabilistic error cancellation with a sparse Pauli-Lindblad noise model, on one qubit.
// Noise of each layer: Lambda = exp(L) with L(rho) = sum_k lam_k (P_k rho P_k - rho), P_k in X, Y, Z. It factors into three commuting
// Pauli channels w_k rho + (1 - w_k) P_k rho P_k with w_k = (1 + exp(-2 lam_k))/2 (van den Berg et al. 2023, Eq. 1, S9).
// Its inverse is the product of (w_k rho - (1 - w_k) P_k rho P_k)/(2 w_k - 1), with cost gamma = prod 1/(2 w_k - 1) = exp(2 sum lam_k) (Eq. S22, S23).
// The lab uses a learned model whose rates may differ from the true ones. Start |+>, L layers of (X gate, then noise), read X.
// X leaves |+> alone, so the ideal value is 1.
import { makeGuess } from '../guess.ts';
import { defaults, runMathLab, InputError, type MathLab } from './math-lab.ts';
import { c, X, Y, Z, matMul, dagger, type Matrix } from '../quantum.ts';

export type Rates = [number, number, number]; // lam_X, lam_Y, lam_Z
export type Profile = 'equal' | 'mostz';
export type ModelKind = 'exact' | 'low10' | 'low20' | 'high10' | 'missz';

export const layerOptions = ['10', '20', '50', '100'] as const;
export const totalOptions = ['0.002', '0.005', '0.01'] as const;
export const profiles: { value: Profile; label: string; split: Rates }[] = [
  { value: 'equal', label: 'Equal X, Y and Z rates', split: [1 / 3, 1 / 3, 1 / 3] },
  { value: 'mostz', label: 'Mostly Z (dephasing-dominated): Z has 80% of the rate', split: [0.1, 0.1, 0.8] },
];
export const models: { value: ModelKind; label: string }[] = [
  { value: 'exact', label: 'Exact model' },
  { value: 'low10', label: 'All rates learned 10% too low' },
  { value: 'low20', label: 'All rates learned 20% too low' },
  { value: 'high10', label: 'All rates learned 10% too high' },
  { value: 'missz', label: 'The Z term is missing from the model' },
];
export const DELTA = 0.05, EPSILON = 0.01; // 95% confidence, +-0.01

export const modelRates = (kind: ModelKind, r: Rates): Rates =>
  kind === 'low10' ? [0.9 * r[0], 0.9 * r[1], 0.9 * r[2]] :
  kind === 'low20' ? [0.8 * r[0], 0.8 * r[1], 0.8 * r[2]] :
  kind === 'high10' ? [1.1 * r[0], 1.1 * r[1], 1.1 * r[2]] :
  kind === 'missz' ? [r[0], r[1], 0] : r;

const zero = (): Matrix => [[c(0), c(0)], [c(0), c(0)]];
const combine = (terms: [number, Matrix][]): Matrix =>
  terms.reduce((acc, [k, m]) => acc.map((row, i) => row.map((x, j) => c(x.re + k * m[i][j].re, x.im + k * m[i][j].im))), zero());
const sandwich = (u: Matrix, rho: Matrix) => matMul(matMul(u, rho), dagger(u));
const trace = (m: Matrix) => m[0][0].re + m[1][1].re;
const paulis = [X, Y, Z];

/** The weight w_k = (1 + e^(-2 lam))/2 of "no error" in one generator factor. */
export const keep = (lam: number) => (1 + Math.exp(-2 * lam)) / 2;

/** One layer of true noise: the three commuting Pauli channels. */
export function applyNoise(rho: Matrix, lam: Rates): Matrix {
  let out = rho;
  lam.forEach((l, k) => { const w = keep(l); out = combine([[w, out], [1 - w, sandwich(paulis[k], out)]]); });
  return out;
}

/** The inverse of the model: the three signed factors, each divided by (2 w - 1). */
export function applyInverse(rho: Matrix, lam: Rates): Matrix {
  let out = rho;
  lam.forEach((l, k) => { const w = keep(l); out = combine([[w / (2 * w - 1), out], [-(1 - w) / (2 * w - 1), sandwich(paulis[k], out)]]); });
  return out;
}

/** Per-layer sampling cost of the inverse: product of 1/(2 w_k - 1), which equals exp(2 sum lam_k). */
export const gammaOf = (lam: Rates) => lam.reduce((g, l) => g / (2 * keep(l) - 1), 1);

/** Pauli fidelity of X, Y, Z for one layer: exp(-2 * (sum of the rates of the generators that anticommute)). */
export const fidelities = (lam: Rates): Rates => [Math.exp(-2 * (lam[1] + lam[2])), Math.exp(-2 * (lam[0] + lam[2])), Math.exp(-2 * (lam[0] + lam[1]))];

const plusState = (): Matrix => [[c(0.5), c(0.5)], [c(0.5), c(0.5)]];
const readX = (rho: Matrix) => trace(matMul(X, rho));

/** Exact <X> after `layers` layers. With a model, each layer's noise is followed by the model's inverse (the mean of the PEC estimator). */
export function run(layers: number, truth: Rates, model?: Rates): number {
  let rho = plusState();
  for (let k = 0; k < layers; k++) {
    rho = applyNoise(sandwich(X, rho), truth);
    if (model) rho = applyInverse(rho, model);
  }
  return readX(rho);
}

export function pec(profile: string, layers: string, total: string, model: string) {
  const pr = profiles.find(p => p.value === profile), md = models.find(m => m.value === model);
  if (!pr || !md || !layerOptions.some(n => n === layers) || !totalOptions.some(n => n === total))
    throw new InputError('Choose a listed noise profile, number of layers, total rate and model.');
  const L = Number(layers), sum = Number(total);
  const truth = pr.split.map(x => x * sum) as Rates;
  const learned = modelRates(md.value, truth);
  const gamma = gammaOf(learned), gammaTotal = gamma ** L;
  const pecMean = run(L, truth, learned);
  return {
    L, truth, learned, gamma, gammaTotal, overhead: gammaTotal ** 2,
    fTrue: fidelities(truth), fModel: fidelities(learned),
    raw: run(L, truth), pecMean,
    shots: Math.ceil(2 * gammaTotal ** 2 * Math.log(2 / DELTA) / EPSILON ** 2),
  };
}

const f6 = (x: number) => (Math.abs(x) < 5e-7 ? 0 : x).toFixed(6);
const f5 = (x: number) => x.toFixed(5);
const sig = (x: number) => (x >= 1e5 ? x.toExponential(3).replace('e+', ' × 10^') : x.toFixed(x >= 100 ? 0 : 3));

export const mathLab: MathLab = {
  controls: [
    { key: 'profile', label: 'True noise profile', initial: 'equal', options: profiles.map(p => ({ value: p.value, label: p.label })) },
    { key: 'layers', label: 'Number of layers L', initial: '100', options: layerOptions.map(n => ({ value: n, label: n })) },
    { key: 'total', label: 'Total Pauli-Lindblad rate per layer, λ_X + λ_Y + λ_Z', initial: '0.01', options: totalOptions.map(n => ({ value: n, label: n })) },
    { key: 'model', label: 'Learned noise model', initial: 'exact', options: models.map(m => ({ value: m.value, label: m.label })) },
  ],
  run: ({ profile, layers, total, model }) => {
    const r = pec(profile, layers, total, model);
    return [
      { label: 'Circuit', value: 'Start |+⟩, ' + r.L + ' layers, each an X gate followed by Pauli noise. Read X.' },
      { label: 'Ideal ⟨X⟩', value: '1' },
      { label: 'True rates λ_X, λ_Y, λ_Z per layer', value: r.truth.map(f5).join(', ') },
      { label: 'Model rates λ_X, λ_Y, λ_Z per layer', value: r.learned.map(f5).join(', ') },
      { label: 'Pauli fidelity of X per layer, true and model', value: f6(r.fTrue[0]) + ' and ' + f6(r.fModel[0]) },
      { label: 'Unmitigated ⟨X⟩', value: f6(r.raw) },
      { label: 'Cost per layer γ = exp(2 × sum of model rates)', value: f6(r.gamma) },
      { label: 'Total cost γ^L', value: sig(r.gammaTotal) },
      { label: 'Shot overhead γ^(2L)', value: sig(r.overhead) },
      { label: 'Mean of the PEC estimator', value: f6(r.pecMean) },
      { label: 'PEC bias (mean minus ideal)', value: f6(r.pecMean - 1) },
      { label: 'Shots for ±0.01 at 95% confidence (Hoeffding bound, worst case)', value: sig(r.shots) },
      { label: 'Precision', value: 'Exact expected values, rounded to six decimal places. The mean is the average over infinitely many shots. No shots are drawn.' },
    ];
  },
};

const nominal = [1, 0.99, 0.88, 0.26];
const choices = ['Exactly 1, because PEC is unbiased', 'About 0.99', 'About 0.88', 'About 0.26'] as const;
const target = pec('equal', '100', '0.01', 'low10').pecMean;
const nearest = nominal.reduce((best, v, i) => (Math.abs(v - target) < Math.abs(nominal[best] - target) ? i : best), 0);
export const guess = makeGuess({
  question: 'The true noise has equal X, Y and Z rates with total 0.01 per layer, over 100 layers. Your learned model has every rate 10% too low. Probabilistic error cancellation inverts that model. With unlimited shots, what average does it return? The ideal value is 1.',
  choices, answer: nearest,
  why: 'Set L = 100, total rate 0.01, equal rates and "All rates learned 10% too low". Each layer leaves a leftover factor of about 0.9987, and 100 layers give about 0.88. PEC is unbiased only for the model it inverts. The unmitigated value is 0.26.',
});

export { defaults, runMathLab };
