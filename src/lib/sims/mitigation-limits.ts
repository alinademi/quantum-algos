// Cost of mitigation by size. Toy: n qubits, D layers, after every qubit in every layer a local depolarizing channel
// D_eps(rho) = (1 - eps) rho + eps tr(rho) I/2, as in Takagi et al. 2022 (Fig. 4). Its Pauli fidelity is f = 1 - eps.
// Probabilistic error cancellation inverts each noisy layer separately (a separate-layer inversion scheme).
// One qubit: the channel is the Pauli mixture with weights p_I = (1 + 3f)/4 and p_X = p_Y = p_Z = (1 - f)/4.
// Its inverse has Pauli eigenvalues 1/f, so weights q_I = (1 + 3/f)/4, q_P = (1 - 1/f)/4, and cost
// gamma_1 = q_I + 3|q_P| = (3 - f)/(2 f) = (2 + eps)/(2 (1 - eps)). Costs multiply over qubits and layers: gamma_1^(n D).
// The range-based sufficient budget factor is gamma^2 (Hoeffding), not a necessary shot ratio.
// Strategy-independent lower bound (Takagi et al. 2022, Theorem 3): the maximum spread of any (Q, K)-protocol with maximum
// bias b grows at least like (1 - 2b)/(K sqrt(2 ln2 n Q)) times (1 - eps_min)^(-L). Only the raw spread-depth factor is shown.
import { makeGuess } from '../guess.ts';
import { defaults, runMathLab, InputError, type MathLab } from './math-lab.ts';

export const qubitOptions = ['10', '50', '100', '200'] as const;
export const depthOptions = ['10', '20', '50', '100'] as const;
export const errorOptions = ['0.0005', '0.001', '0.002'] as const;
export const DELTA = 0.05, PRECISION = 0.01;

/** gamma for one qubit layer, closed form (3 - f)/(2 f) with f = 1 - eps. */
export const gammaOne = (eps: number) => (2 + eps) / (2 * (1 - eps));

export function limits(qubits: string, depth: string, error: string) {
  if (!qubitOptions.some(x => x === qubits) || !depthOptions.some(x => x === depth) || !errorOptions.some(x => x === error))
    throw new InputError('Choose a listed number of qubits, depth and error.');
  const n = Number(qubits), D = Number(depth), eps = Number(error), gates = n * D;
  const lnGamma = Math.log(gammaOne(eps));
  const log10Total = gates * lnGamma / Math.LN10;
  const log10Overhead = 2 * log10Total;
  const log10Shots = log10Overhead + Math.log10(2 * Math.log(2 / DELTA) / PRECISION ** 2);
  return {
    n, D, eps, gates, gamma1: gammaOne(eps), log10Total, log10Overhead, log10Shots,
    clean: (1 - eps) ** gates,
    depthFactor: (1 - eps) ** (-D),
    maxDepth: Math.floor(6 * Math.LN10 / (2 * n * lnGamma)),
  };
}

/** Print 10^l: plain for small values, otherwise a x 10^e. */
export function sci(l: number): string {
  if (l < 4) return String(Number((10 ** l).toPrecision(3)));
  let e = Math.floor(l), m = 10 ** (l - e);
  if (Number(m.toFixed(2)) >= 10) { m /= 10; e += 1; }
  return m.toFixed(2) + ' × 10^' + e;
}
const p4 = (x: number) => x.toPrecision(4);

export const mathLab: MathLab = {
  controls: [
    { key: 'qubits', label: 'Number of qubits n', initial: '100', options: qubitOptions.map(x => ({ value: x, label: x })) },
    { key: 'depth', label: 'Number of layers D', initial: '50', options: depthOptions.map(x => ({ value: x, label: x })) },
    { key: 'error', label: 'Depolarizing strength ε per qubit per layer', initial: '0.001', options: errorOptions.map(x => ({ value: x, label: x })) },
  ],
  run: ({ qubits, depth, error }) => {
    const r = limits(qubits, depth, error);
    return [
      { label: 'Circuit', value: r.n + ' qubits, ' + r.D + ' layers, after each qubit in each layer: D_ε(ρ) = (1 − ε)ρ + ε·I/2' },
      { label: 'Qubit layers n × D', value: String(r.gates) },
      { label: 'Chance a run has no depolarizing event, (1 − ε)^(nD)', value: p4(r.clean) },
      { label: 'Cancellation cost per qubit layer γ = (2 + ε) / (2(1 − ε))', value: r.gamma1.toFixed(6) },
      { label: 'Total cost γ^(nD)', value: sci(r.log10Total) },
      { label: 'Sufficient shot-budget factor γ^(2nD) (layers inverted one by one)', value: sci(r.log10Overhead) },
      { label: 'Sufficient shot budget for ±0.01 at 95% confidence (Hoeffding, before rounding)', value: sci(r.log10Shots) },
      { label: 'Raw spread-depth factor (1 − ε)^(−D) (Takagi et al. Theorem 3, prefactor dropped)', value: p4(r.depthFactor) },
      { label: 'Deepest circuit with sufficient shot-budget factor at most 10^6 at this n and ε', value: String(r.maxDepth) + ' layers' },
      { label: 'Precision', value: 'Closed-form costs from the Pauli decomposition, shown with four significant digits. No shots are drawn.' },
    ];
  },
};

const nominal = [3, 3e2, 3e6, 3e9];
const choices = ['About 3 times', 'About 300 times', 'About 3 million times', 'About 3 billion times'] as const;
const target = limits('100', '50', '0.001').log10Overhead;
const nearest = nominal.reduce((best, v, i) => (Math.abs(Math.log10(v) - target) < Math.abs(Math.log10(nominal[best]) - target) ? i : best), 0);
export const guess = makeGuess({
  question: 'A 100-qubit circuit has 50 layers. Each qubit suffers depolarizing noise of strength 0.001 per layer. Probabilistic error cancellation inverts every layer. By what factor does the range-based sufficient shot budget grow compared with the same noiseless bound?',
  choices, answer: nearest,
  why: 'Set 100 qubits, 50 layers and ε = 0.001. The cost per qubit layer is γ = 1.0015, which looks tiny, but it is raised to the power n × D = 5000 and then squared for the budget factor. It is about 3.3 × 10^6, not a required shot ratio.',
});

export { defaults, runMathLab };
