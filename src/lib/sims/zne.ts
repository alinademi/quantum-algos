// Zero-noise extrapolation on one qubit. The noise strength is scaled by a factor c = 1, 2, 3 (the noise
// generator is multiplied by c, as in pulse stretching: Temme, Bravyi and Gambetta 2017; Kandala et al. 2019).
// The lab measures one +-1 observable O and extrapolates its average E(c) back to c = 0.
// Four noise types, each evolved exactly as a density matrix:
//   depol    start |0>, read Z. Bloch vector scaled by s^c, so E(c) = s^c. Ideal 1.
//   damp     start |1>, read Z. Amplitude damping with survival s^c, so E(c) = 1 - 2 s^c. Ideal -1.
//   dephase  Pauli noise whose x and y factors are s^(5c) and z factor is s^c. Start cos(pi/8)|0> + sin(pi/8)|1>
//            (Bloch vector (1,0,1)/sqrt2), read (X+Z)/sqrt2. E(c) = (s^c + s^(5c))/2. Ideal 1.
//   readout  as depol, plus a readout flip of 2% that no scaling touches: E(c) = 0.96 s^c. Ideal 1.
// Statistics: each E(c) is estimated from N shots of a +-1 outcome, so Var = (1 - E^2)/N.
import { makeGuess } from '../guess.ts';
import { defaults, runMathLab, InputError, type MathLab } from './math-lab.ts';
import { c, X, Y, Z, I, matMul, dagger, type Matrix } from '../quantum.ts';

export type NoiseType = 'depol' | 'damp' | 'dephase' | 'readout';
export type Method = 'linear' | 'richardson' | 'exp';

export const READOUT_FLIP = 0.02;
export const noiseTypes: { value: NoiseType; label: string }[] = [
  { value: 'depol', label: 'Depolarizing' },
  { value: 'damp', label: 'Amplitude damping, start in |1⟩' },
  { value: 'dephase', label: 'Dephasing-dominated Pauli noise' },
  { value: 'readout', label: 'Depolarizing plus a 2% readout flip that cannot be scaled' },
];
export const decayOptions = ['0.9', '0.7', '0.5'] as const;
export const shotOptions = ['100', '1000', '10000', '100000'] as const;
export const methods: { value: Method; label: string; nodes: number[] }[] = [
  { value: 'linear', label: 'Linear, scales 1 and 2', nodes: [1, 2] },
  { value: 'richardson', label: 'Quadratic (Richardson), scales 1, 2 and 3', nodes: [1, 2, 3] },
  { value: 'exp', label: 'Exponential to zero, scales 1 and 2', nodes: [1, 2] },
];

const zero = (): Matrix => [[c(0), c(0)], [c(0), c(0)]];
const combine = (terms: [number, Matrix][]): Matrix =>
  terms.reduce((acc, [k, m]) => acc.map((row, i) => row.map((x, j) => c(x.re + k * m[i][j].re, x.im + k * m[i][j].im))), zero());
const sandwich = (u: Matrix, rho: Matrix) => matMul(matMul(u, rho), dagger(u));
const trace = (m: Matrix) => m[0][0].re + m[1][1].re;
const S2 = Math.SQRT1_2;
const ket = (a: number, b: number): Matrix => [[c(a * a), c(a * b)], [c(a * b), c(b * b)]];

/** Start state, observable and ideal value for each noise type. */
export function setup(type: NoiseType): { rho0: Matrix; obs: Matrix; ideal: number } {
  const half = Math.PI / 8;
  let rho0: Matrix, obs: Matrix = Z;
  if (type === 'damp') rho0 = [[c(0), c(0)], [c(0), c(1)]];
  else if (type === 'dephase') {
    rho0 = ket(Math.cos(half), Math.sin(half));
    obs = combine([[S2, X], [S2, Z]]);
  } else rho0 = [[c(1), c(0)], [c(0), c(0)]];
  return { rho0, obs, ideal: trace(matMul(obs, rho0)) };
}

/** The noise of the whole circuit, with its strength multiplied by `scale`, applied to rho. */
export function applyNoise(type: NoiseType, s: number, scale: number, rho: Matrix): Matrix {
  const f = s ** scale; // survival factor of the decaying part at this scale
  if (type === 'depol' || type === 'readout') return combine([[f, rho], [(1 - f) / 2 * trace(rho), I]]);
  if (type === 'damp') {
    const g = 1 - f; // damping chance
    const k0: Matrix = [[c(1), c(0)], [c(0), c(Math.sqrt(f))]], k1: Matrix = [[c(0), c(Math.sqrt(g))], [c(0), c(0)]];
    return combine([[1, sandwich(k0, rho)], [1, sandwich(k1, rho)]]);
  }
  // dephasing-dominated Pauli channel: Bloch factors u = s^(5c) on x and y, v = s^c on z
  const u = s ** (5 * scale), v = f;
  const pI = (1 + 2 * u + v) / 4, pX = (1 - v) / 4, pZ = (1 - 2 * u + v) / 4;
  return combine([[pI, rho], [pX, sandwich(X, rho)], [pX, sandwich(Y, rho)], [pZ, sandwich(Z, rho)]]);
}

/** Exact average of the measured +-1 observable at noise scale `scale`. */
export function noisyValue(type: NoiseType, s: number, scale: number): number {
  const { rho0, obs } = setup(type);
  const e = trace(matMul(obs, applyNoise(type, s, scale, rho0)));
  return type === 'readout' ? (1 - 2 * READOUT_FLIP) * e : e;
}

/** Lagrange weights at zero for the scale factors `nodes` (Richardson extrapolation). */
export const richardsonWeights = (nodes: readonly number[]): number[] =>
  nodes.map((a, i) => nodes.reduce((w, b, j) => (j === i ? w : w * (0 - b) / (a - b)), 1));

/** Extrapolation to zero noise. `e` holds E(1), E(2), E(3). Exponential needs E(1) and E(2) of the same sign. */
export function extrapolate(method: Method, e: readonly number[]): { estimate: number | null; weights: number[] | null } {
  if (method === 'exp') {
    if (!(e[0] * e[1] > 0)) return { estimate: null, weights: null };
    return { estimate: e[0] * e[0] / e[1], weights: null };
  }
  const nodes = methods.find(m => m.value === method)!.nodes;
  const weights = richardsonWeights(nodes);
  return { estimate: weights.reduce((t, w, i) => t + w * e[i], 0), weights };
}

/** Standard deviation of the estimate with N shots per scale. Exact for the linear methods; first order (delta method) for the exponential one. */
export function estimatorStd(method: Method, e: readonly number[], shots: number): number {
  const v = e.map(x => (1 - x * x) / shots);
  if (method === 'exp') {
    const g1 = 2 * e[0] / e[1], g2 = -(e[0] * e[0]) / (e[1] * e[1]);
    return Math.sqrt(g1 * g1 * v[0] + g2 * g2 * v[1]);
  }
  const w = richardsonWeights(methods.find(m => m.value === method)!.nodes);
  return Math.sqrt(w.reduce((t, wi, i) => t + wi * wi * v[i], 0));
}

export function zne(type: string, decay: string, method: string, shots: string) {
  const nt = noiseTypes.find(n => n.value === type), m = methods.find(x => x.value === method);
  if (!nt || !m || !decayOptions.some(d => d === decay) || !shotOptions.some(n => n === shots))
    throw new InputError('Choose a listed noise type, decay factor, method and shot count.');
  const s = Number(decay), n = Number(shots);
  const { ideal } = setup(nt.value);
  const e = [1, 2, 3].map(k => noisyValue(nt.value, s, k));
  const { estimate, weights } = extrapolate(m.value, e);
  const stdRaw = Math.sqrt((1 - e[0] * e[0]) / n);
  const stdEst = estimate === null ? null : estimatorStd(m.value, e, n);
  const bias = estimate === null ? null : estimate - ideal;
  return {
    type: nt.value, s, n, ideal, e, weights, estimate, bias, stdRaw, stdEst,
    rawError: e[0] - ideal,
    weightSquares: weights ? weights.reduce((t, w) => t + w * w, 0) : null,
    rms: bias === null || stdEst === null ? null : Math.hypot(bias, stdEst),
    rawRms: Math.hypot(e[0] - ideal, stdRaw),
  };
}

const f6 = (x: number) => (Math.abs(x) < 5e-7 ? 0 : x).toFixed(6);
const na = 'not defined: the values at scales 1 and 2 are zero or have opposite signs';

const settingText: Record<NoiseType, string> = {
  depol: 'Start |0⟩, read Z. Depolarizing noise, Bloch vector scaled by s^c.',
  damp: 'Start |1⟩, read Z. Amplitude damping, the chance of staying in |1⟩ is s^c.',
  dephase: 'Start cos(π/8)|0⟩ + sin(π/8)|1⟩, read (X + Z)/√2. Pauli noise: x and y shrink by s^(5c), z by s^c.',
  readout: 'Start |0⟩, read Z. Depolarizing noise, Bloch vector scaled by s^c, then a 2% chance that the readout flips (not scaled).',
};

export const mathLab: MathLab = {
  controls: [
    { key: 'noise', label: 'Noise type', initial: 'depol', options: noiseTypes.map(n => ({ value: n.value, label: n.label })) },
    { key: 'decay', label: 'Decay factor s at scale 1', initial: '0.7', options: decayOptions.map(d => ({ value: d, label: d })) },
    { key: 'method', label: 'Extrapolation', initial: 'linear', options: methods.map(m => ({ value: m.value, label: m.label })) },
    { key: 'shots', label: 'Shots per scale N', initial: '1000', options: shotOptions.map(n => ({ value: n, label: n })) },
  ],
  run: ({ noise, decay, method, shots }) => {
    const r = zne(noise, decay, method, shots);
    return [
      { label: 'Setting', value: settingText[r.type] },
      { label: 'Ideal ⟨O⟩', value: f6(r.ideal) },
      { label: 'Noisy ⟨O⟩, scale 1', value: f6(r.e[0]) },
      { label: 'Noisy ⟨O⟩, scale 2', value: f6(r.e[1]) },
      { label: 'Noisy ⟨O⟩, scale 3 (used only by the quadratic fit)', value: f6(r.e[2]) },
      { label: 'Unmitigated error (scale 1 minus ideal)', value: f6(r.rawError) },
      { label: 'Weights on the scale values', value: r.weights ? r.weights.map(f6).join(', ') : r.estimate === null ? 'n/a' : 'none: E(0) = E(1)² / E(2)' },
      { label: 'ZNE estimate', value: r.estimate === null ? na : f6(r.estimate) },
      { label: 'ZNE bias (estimate minus ideal)', value: r.bias === null ? 'n/a' : f6(r.bias) },
      { label: 'Sum of squared weights', value: r.weightSquares === null ? 'n/a for the exponential fit' : f6(r.weightSquares) },
      { label: 'Std dev of the unmitigated value (N shots)', value: f6(r.stdRaw) },
      { label: 'Std dev of the ZNE estimate (N shots per scale)', value: r.stdEst === null ? 'n/a' : f6(r.stdEst) },
      { label: 'Root mean square error, unmitigated', value: f6(r.rawRms) },
      { label: 'Root mean square error, ZNE', value: r.rms === null ? 'n/a' : f6(r.rms) },
      { label: 'Precision', value: 'Exact expected values and exact standard deviations of the linear fits, rounded to six decimal places. For the exponential fit, bias is the population-fit offset and the standard deviation and RMSE are first-order proxies; a finite-shot ratio may be biased or undefined. No shots are drawn.' },
    ];
  },
};

const nominal = [1, 0.96, 0.93, 0.67];
const choices = ['1.00, the exact ideal value', '0.96', '0.93', '0.67, nothing improves'] as const;
const target = zne('readout', '0.7', 'exp', '1000').estimate!;
const nearest = nominal.reduce((best, v, i) => (Math.abs(v - target) < Math.abs(nominal[best] - target) ? i : best), 0);
export const guess = makeGuess({
  question: 'The noise is depolarizing with s = 0.7 at scale 1, plus a 2% readout flip that stretching does not change. You fit an exponential through scales 1 and 2 and read it at zero. The ideal value is 1. What does the extrapolation return?',
  choices, answer: nearest,
  why: 'Choose "Depolarizing plus a 2% readout flip" and "Exponential to zero". The flip multiplies every point by 0.96 at every scale, so the fit follows 0.96 s^c and returns 0.96, a bias of −0.04 that more scales cannot remove.',
});

export { defaults, runMathLab };
