// Superactivation of quantum capacity: the pure math behind the shared MathLab tool. No DOM.
// Sources: Smith and Yard, Science 321, 1812 (2008), arXiv:0807.4935 (v2). Two channels with zero quantum capacity (a
//   private Horodecki channel N_H, whose Choi state is PPT, and a 50% erasure channel A_e, which is symmetric) have a
//   joint channel with positive quantum capacity. Their supporting material, "A four-dimensional private Horodecki
//   channel" (arXiv v2, PDF p. 18) gives the six Kraus operators of N_H on a four-level input; its Theorem gives
//   I_c(N ⊗ A_e, rho_AC) = (1/2) [I(X;B) − I(X;E)] for an ensemble {p_x, rho_x} and the matching purified input rho_AC,
//   and the bound Q(N_H ⊗ A_e) >= I_c > 0.01 (PDF p. 16) for the ensemble rho_x = |x><x| ⊗ I/2.
//   Hastings, Nature Physics 5, 255 (2009), arXiv:0809.3972: a different effect, a random construction of a channel pair
//   that breaks additivity of minimum output entropy, and so of the maximum single-use Holevo quantity (via Shor 2004). It is not computed here.
// A NOTE ON ONE SIGN. N_H is the channel whose Choi state is the PPT state of Horodecki, Pankowski, Horodecki and
//   Horodecki (IEEE Trans. Inf. Theory 54, 2621 (2008), arXiv:quant-ph/0506203, eq. 15), so M1 = (1/2) diag(√(2−√2),
//   −√(2+√2)). The arXiv v2 supporting material of Smith and Yard prints no minus sign. With a plus sign the Kraus set is
//   trace preserving, but its Choi state is not PPT (smallest eigenvalue of the partial transpose about −0.0732) and the
//   environment learns the key bit (I(X;E) about 0.165). With the minus sign the Choi state is PPT (smallest eigenvalue 0),
//   I(X;E) = 0 and I(X;B) = 1 − h2(q) (our computation; Smith and Yard state only I(X;B) − I(X;E) > 0.02).
//   krausNH(true) gives the printed sign. The test file checks both.
// Conventions (as in quantum.ts):
// - N_H takes two qubits A1 A2 (index 2 a1 + a2) to two qubits. Its six Kraus operators are
//   √(q/2) I⊗|0><0|, √(q/2) Z⊗|1><1|, √(q/4) Z⊗Y, √(q/4) I⊗X, √(1−q) X⊗M0, √(1−q) Y⊗M1, with q = √2/(1+√2),
//   M0 = (1/2) diag(√(2+√2), √(2−√2)), M1 = (1/2) diag(√(2−√2), −√(2+√2)).
// - A_e is the 50% erasure channel on a four-level system: with chance 1/2 the input arrives in a five-level output
//   (basis |0>..|3> and a flag |e>), otherwise the output is the flag. Kraus: √(1/2) (identity into |0>..|3>) and
//   √(1/2) |e><i| for i = 0..3.
// - Joint input: A (four levels) then C (four levels), index 4 a + c. The joint Kraus operators are N_k ⊗ E_m.
// - Entropy is in bits (log base 2). Coherent information I_c = S(output) − S(environment). The environment state of
//   Kraus operators K_k on input rho has entries Tr(K_k rho K_l†).
import { makeGuess } from '../guess.ts';
import type { MathLab } from './math-lab.ts';
import { c, add, mul, conj, scale, kron, matMul, dagger, I, X, Y, Z, type Matrix } from '../quantum.ts';
import { entropy, binaryEntropy } from './entanglement-entropy.ts';
import { eigenvalues } from './separability.ts';

const sm = (m: Matrix, k: number): Matrix => m.map((r) => r.map((x) => scale(x, k)));
const proj = (i: number): Matrix => [[c(i === 0 ? 1 : 0), c(0)], [c(0), c(i === 1 ? 1 : 0)]];
const diag2 = (a: number, b: number): Matrix => [[c(a), c(0)], [c(0), c(b)]];
const zeros = (r: number, cc: number): Matrix => Array.from({ length: r }, () => Array.from({ length: cc }, () => c(0)));

/** q = √2/(1+√2) of the supporting material. */
export const Q_PARAM = Math.SQRT2 / (1 + Math.SQRT2);

/** The six Kraus operators (4 by 4) of the four-level private Horodecki channel. printedSign = true gives M1 exactly as printed (not PPT). */
export function krausNH(printedSign = false): Matrix[] {
  const q = Q_PARAM, a = Math.sqrt(2 + Math.SQRT2) / 2, b = Math.sqrt(2 - Math.SQRT2) / 2;
  const M0 = diag2(a, b), M1 = diag2(b, printedSign ? a : -a);
  return [
    sm(kron(I, proj(0)), Math.sqrt(q / 2)), sm(kron(Z, proj(1)), Math.sqrt(q / 2)),
    sm(kron(Z, Y), Math.sqrt(q / 4)), sm(kron(I, X), Math.sqrt(q / 4)),
    sm(kron(X, M0), Math.sqrt(1 - q)), sm(kron(Y, M1), Math.sqrt(1 - q)),
  ];
}

/** The five Kraus operators (5 by 4) of the 50% erasure channel on four levels. */
export function krausErasure(): Matrix[] {
  const keep = zeros(5, 4);
  for (let i = 0; i < 4; i++) keep[i][i] = c(Math.SQRT1_2);
  const lose = [0, 1, 2, 3].map((i) => { const m = zeros(5, 4); m[4][i] = c(Math.SQRT1_2); return m; });
  return [keep, ...lose];
}

/** All products N_k ⊗ E_m: the Kraus operators (20 by 16) of the joint channel. */
export const krausJoint = (): Matrix[] => krausNH().flatMap((n) => krausErasure().map((e) => kron(n, e)));

/** sum_k K_k† K_k, which must be the identity for a channel. */
export function completeness(ks: Matrix[]): Matrix {
  return ks.map((K) => matMul(dagger(K), K)).reduce((t, m) => t.map((r, i) => r.map((x, j) => add(x, m[i][j]))));
}

/** The output state and the environment state of Kraus operators acting on rho. */
export function through(ks: Matrix[], rho: Matrix): { out: Matrix; env: Matrix } {
  const rows = ks[0].length, cols = ks[0][0].length;
  const kr = ks.map((K) => matMul(K, rho));                 // K rho, rows by cols
  // output: (K rho K†)_ij = sum_s (K rho)_is conj(K_js), summed over the Kraus operators
  const out = zeros(rows, rows);
  for (let k = 0; k < ks.length; k++) for (let i = 0; i < rows; i++) for (let j = 0; j < rows; j++) {
    let t = c(0);
    for (let s = 0; s < cols; s++) t = add(t, mul(kr[k][i][s], conj(ks[k][j][s])));
    out[i][j] = add(out[i][j], t);
  }
  // environment: env_kl = Tr(K_k rho K_l†) = sum_ij (K_k rho)_ij conj(K_l_ij)
  const env = ks.map((_, k) => ks.map((K2) => {
    let t = c(0);
    for (let i = 0; i < rows; i++) for (let j = 0; j < cols; j++) t = add(t, mul(kr[k][i][j], conj(K2[i][j])));
    return t;
  }));
  return { out, env };
}

const S_OF = (m: Matrix) => entropy(eigenvalues(m).map((x) => Math.max(0, x)));
/** Coherent information S(out) − S(env) of Kraus operators on an input. */
export function coherentInfo(ks: Matrix[], rho: Matrix): { sOut: number; sEnv: number; ic: number } {
  const { out, env } = through(ks, rho);
  const sOut = S_OF(out), sEnv = S_OF(env);
  return { sOut, sEnv, ic: sOut - sEnv };
}

/** The maximally mixed input on d levels. */
export const mixed = (d: number): Matrix => Array.from({ length: d }, (_, i) => Array.from({ length: d }, (_, j) => c(i === j ? 1 / d : 0)));

/** The joint input rho_AC: A1 and C1 hold the same random bit x, and A2 C2 are the pair |Φ+> = (|00> + |11>)/√2. Index 4a + c. */
export function inputAC(): Matrix {
  const rho = zeros(16, 16);
  for (const x of [0, 1]) {
    const idx = [10 * x, 10 * x + 5];           // |a = 2x + j, c = 2x + j> for j = 0, 1
    for (const i of idx) for (const j of idx) rho[i][j] = c(0.25);
  }
  return rho;
}

/** The key-bit ensemble of the supporting material: rho_x = |x><x| on A1, I/2 on A2, equal probability. */
export const ensemble = (): Matrix[] => [0, 1].map((x) => [0, 1, 2, 3].map((i) => [0, 1, 2, 3].map((j) => c(i === j && (i >> 1) === x ? 0.5 : 0))));

/** I(X;B) and I(X;E) for the ensemble sent through N_H. */
export function privateInfo(ks: Matrix[] = krausNH()): { ixb: number; ixe: number } {
  const runs = ensemble().map((r) => through(ks, r));
  const avg = (ms: Matrix[]) => ms.reduce((t, m) => t.map((r, i) => r.map((x, j) => add(x, scale(m[i][j], 0.5)))), zeros(ms[0].length, ms[0].length));
  const ixb = S_OF(avg(runs.map((r) => r.out))) - runs.reduce((t, r) => t + S_OF(r.out), 0) / 2;
  const ixe = S_OF(avg(runs.map((r) => r.env))) - runs.reduce((t, r) => t + S_OF(r.env), 0) / 2;
  return { ixb, ixe };
}

/** The partial transpose (on the output factor) of the Choi state (id ⊗ N)(Φ), a 16 by 16 matrix. */
export function choiPartialTranspose(ks: Matrix[] = krausNH()): Matrix {
  const phi = Array.from({ length: 16 }, (_, i) => c(i % 5 === 0 ? 0.5 : 0));   // (1/2) sum_i |i>|i>, index 4 i + i
  const proj16: Matrix = phi.map((x) => phi.map((y) => mul(x, conj(y))));
  const id4 = mixed(4).map((r) => r.map((x) => scale(x, 4)));
  const J = ks.map((K) => { const big = kron(id4, K); return matMul(matMul(big, proj16), dagger(big)); })
    .reduce((t, m) => t.map((r, i) => r.map((x, j) => add(x, m[i][j]))));
  // partial transpose on the second (output) factor: entry (a b, a' b') takes the value at (a b', a' b)
  return J.map((r, i) => r.map((_, j) => J[4 * (i >> 2) + (j & 3)][4 * (j >> 2) + (i & 3)]));
}

/** The smallest eigenvalue of that partial transpose. 0 (up to rounding) means the Choi state is PPT, which makes the channel entanglement-binding. */
export const choiPartialTransposeMin = (ks: Matrix[] = krausNH()): number => Math.min(...eigenvalues(choiPartialTranspose(ks)));

const row = (label: string, value: string | number) => ({ label, value: String(value) });
const fmt = (x: number) => String(Number(x.toFixed(9)) + 0);
const clean = (x: number) => (Math.abs(x) < 1e-9 ? 0 : x);

const USES = {
  nh: 'The private Horodecki channel N_H alone, with the maximally mixed input I/4',
  ae: 'The 50% erasure channel A_e alone, with the maximally mixed input I/4',
  both: 'Both together, as one channel N_H ⊗ A_e, with the special input ρ_AC',
} as const;
type Use = keyof typeof USES;

export function joint(use: Use): { sOut: number; sEnv: number; ic: number } {
  if (use === 'nh') return coherentInfo(krausNH(), mixed(4));
  if (use === 'ae') return coherentInfo(krausErasure(), mixed(4));
  return coherentInfo(krausJoint(), inputAC());
}

export const mathLab: MathLab = {
  controls: [{ key: 'use', label: 'What is used', initial: 'both', options: (Object.keys(USES) as Use[]).map((k) => ({ value: k, label: USES[k] })) }],
  run: (v) => {
    const use = v.use as Use, r = joint(use), pi = privateInfo(), ppt = choiPartialTransposeMin();
    return [
      row('Used', USES[use]),
      row('Output entropy S(output) (bits)', fmt(r.sOut)),
      row('Environment entropy S(environment) (bits)', fmt(r.sEnv)),
      row('Coherent information S(output) − S(environment), one use (bits)', fmt(clean(r.ic))),
      row('Reading', r.ic > 1e-9 ? 'Above 0: a code can send qubits through this channel, at this rate or better.' : 'Not above 0 for this input. For N_H and A_e the quantum capacity is 0 for every input and every number of uses, by theory.'),
      row('N_H Choi state: smallest eigenvalue of the partial transpose', fmt(clean(ppt))),
      row('N_H key-bit ensemble: I(X;B) (bits)', fmt(pi.ixb)),
      row('N_H key-bit ensemble: I(X;E) (bits)', fmt(clean(pi.ixe))),
      row('Private information I(X;B) − I(X;E) (bits)', fmt(pi.ixb - clean(pi.ixe))),
      row('Half of that, the joint coherent information by the theorem of Smith and Yard (bits)', fmt((pi.ixb - clean(pi.ixe)) / 2)),
      row('Closed form 1 − h2(q), q = √2/(1+√2) (bits)', fmt(1 - binaryEntropy(Q_PARAM))),
      row('Precision', 'Eigenvalues by Jacobi rotations on 2n by 2n real matrices. Entropies in bits to nine decimal places. Values below 1e-9 in size are shown as 0.'),
    ];
  },
};

const choices = [
  'Nothing: zero plus zero is zero, as for independent classical stochastic channels',
  'A small positive rate',
  'Close to one qubit per use',
] as const;
const together = joint('both').ic;
export const guess = makeGuess({
  question: 'The private Horodecki channel N_H cannot send any qubits, however it is used. Neither can the 50% erasure channel A_e. What can they send used side by side as one channel?',
  choices,
  answer: together > 0.5 ? 2 : together > 1e-9 ? 1 : 0,
  why: 'Choose "Both together". The coherent information is about 0.0107 bit, above 0, so qubits can be sent at a positive rate (at least the unrounded coherent information). Each channel alone gives 0 or less. Quantum capacities do not simply add.',
});
