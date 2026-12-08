// Entanglement-assisted capacity: the pure math behind the shared MathLab tool. No DOM.
// Sources: Bennett, Shor, Smolin, Thapliyal (BSST), IEEE TIT 48, 2637 (2002), arXiv:quant-ph/0106052: Theorem 1 (eq. 7),
//   C_E(N) = max over inputs rho of H(rho) + H(N(rho)) - H((N ⊗ I) Phi_rho), where Phi_rho purifies rho; the formula is
//   concave in rho and additive, so it is a single-letter formula; Table 1: the noiseless qubit channel has C_E = 2,
//   and the "2/3 depolarizing" qubit channel (with chance 2/3 the state is replaced by I/2, which is p = 1/2 here) has C_E = 0.2075 and C = 0.0817 (C proved by King); the 50% erasure channel has C = 1/2 and C_E = 1, and the 100% dephasing channel has C = C_E = 1; as the depolarizing
//   probability goes to 1 the ratio C_E/C goes to 3 (BSST, p. 35 discussion following Fig. 7).
// King, "The capacity of the quantum depolarizing channel", IEEE TIT 49, 221 (2003), arXiv:quant-ph/0204172: the Holevo
//   quantity of the depolarizing channel is additive, so its classical capacity C is single-letter.
// DiVincenzo, Shor, Smolin, PRA 57, 830 (1998): coherent information is
//   superadditive for the depolarizing channel. Leditzky, Leung and Smith (arXiv:1705.04335, p. 2): Q = 1 at p = 0,
//   Q = 0 for p >= 1/4; antidegradability follows from the symmetric extension proof in the #480 audit; in general Q is unknown for 0 < p < 1/4.
// Conventions (as in quantum.ts):
// - Qubit depolarizing channel with error probability p: N(rho) = (1 - p) rho + (p/3)(X rho X + Y rho Y + Z rho Z).
//   Kraus operators sqrt(1-p) I, sqrt(p/3) X, sqrt(p/3) Y, sqrt(p/3) Z. The same map is (1 - 4p/3) rho + (4p/3) I/2.
//   p = 3/4 is completely depolarizing, and the lab stops there (past it the map is not "more noise" in the same sense).
// - Input rho_q = diag(q, 1 - q), purified as |phi> = sqrt(q)|00> + sqrt(1-q)|11>. The reference is qubit 0 (A), the
//   channel input is qubit 1 (B in) and its output is qubit 1. The channel acts on qubit 1 only. Index i = 2a + b.
// - The channel is covariant, N(U rho U†) = U N(rho) U†, so every input has the same numbers as a diagonal one, and
//   the maximum over diagonal inputs is the maximum over all inputs.
// - Entropy is in bits (log base 2). I(A:B) = S(A) + S(B) - S(AB).
import { makeGuess } from '../guess.ts';
import { defaults, runMathLab, type MathLab } from './math-lab.ts';
import { c, kron, matMul, dagger, scale, add, I, X, Y, Z, type Matrix, type State } from '../quantum.ts';
import { entropy, binaryEntropy } from './entanglement-entropy.ts';
import { eigenvalues, outer, combine } from './separability.ts';

/** The four Kraus operators of the depolarizing channel with error probability p, each 2 by 2. */
export const kraus = (p: number): Matrix[] => [
  scale2(I, Math.sqrt(1 - p)), scale2(X, Math.sqrt(p / 3)), scale2(Y, Math.sqrt(p / 3)), scale2(Z, Math.sqrt(p / 3)),
];
function scale2(m: Matrix, k: number): Matrix { return m.map((row) => row.map((x) => scale(x, k))); }

/** The purified input: sqrt(q)|00> + sqrt(1-q)|11>. */
export const purified = (q: number): State => [c(Math.sqrt(q)), c(0), c(0), c(Math.sqrt(1 - q))];

/** (I ⊗ N)(|phi><phi|): the reference and the channel output, a 4 by 4 density matrix. */
export function jointState(p: number, q: number): Matrix {
  const parts = kraus(p).map((K) => {
    const big = kron(I, K);
    return matMul(matMul(big, outer(purified(q))), dagger(big));
  });
  return parts.reduce((t, m) => t.map((row, i) => row.map((x, j) => add(x, m[i][j]))));
}

const S_OF = (m: Matrix) => entropy(eigenvalues(m).map((x) => Math.max(0, x)));
/** The channel output N(rho_q) as a 2 by 2 matrix: the joint state with the reference traced out. */
function outputState(p: number, q: number): Matrix {
  const J = jointState(p, q);
  return [0, 1].map((b) => [0, 1].map((b2) => add(J[b][b2], J[2 + b][2 + b2])));
}

export type Entropies = { a: number; b: number; ab: number; mutual: number; coherent: number };
/** S(A), S(B), S(AB), the mutual information S(A) + S(B) - S(AB) and the coherent information S(B) - S(AB). */
export function entropies(p: number, q: number): Entropies {
  const a = binaryEntropy(q), b = S_OF(outputState(p, q)), ab = S_OF(jointState(p, q));
  return { a, b, ab, mutual: a + b - ab, coherent: b - ab };
}

/** C_E = max over q of the mutual information. It is concave in the input, so a ternary search finds the peak. */
export function bestInput(p: number): { q: number; value: number } {
  let lo = 0, hi = 1;
  for (let i = 0; i < 80; i++) {
    const m1 = lo + (hi - lo) / 3, m2 = hi - (hi - lo) / 3;
    if (entropies(p, m1).mutual < entropies(p, m2).mutual) lo = m1; else hi = m2;
  }
  const q = (lo + hi) / 2;
  return { q, value: entropies(p, q).mutual };
}

/** The classical capacity of the depolarizing channel: 1 - h(2p/3) bits per use. The upper bound needs additivity (King 2003). */
export const classicalCapacity = (p: number): number => 1 - binaryEntropy((2 * p) / 3);

const row = (label: string, value: string | number) => ({ label, value: String(value) });
const fmt = (x: number) => String(Number((x + 0).toFixed(9)) + 0);
const PS = ['0', '0.05', '0.1', '0.25', '0.5', '0.75'];
const QS = ['0.5', '0.75', '0.9', '1'];

export const mathLab: MathLab = {
  controls: [
    { key: 'p', label: 'Depolarizing error probability p', initial: '0.5', options: PS.map((v) => ({ value: v, label: v })) },
    { key: 'q', label: 'Input population q of |0⟩ (the input is diag(q, 1 − q))', initial: '0.5', options: QS.map((v) => ({ value: v, label: v })) },
  ],
  run: (v) => {
    const p = +v.p, q = +v.q;
    const e = entropies(p, q), best = bestInput(p), C = classicalCapacity(p);
    const hashing = entropies(p, 0.5).coherent;
    return [
      row('Channel', 'Qubit depolarizing: (1 − p) ρ + (p/3)(XρX + YρY + ZρZ), p = ' + p),
      row('Input', 'diag(' + q + ', ' + fmt(1 - q) + '), purified by a reference qubit'),
      row('Input entropy S(A) (bits)', fmt(e.a)),
      row('Output entropy S(B) (bits)', fmt(e.b)),
      row('Joint entropy S(AB), reference and output (bits)', fmt(e.ab)),
      row('Mutual information I(A:B) for this input (bits per use)', fmt(e.mutual)),
      row('Entanglement-assisted capacity C_E: best input population', best.value < 1e-9 ? 'any (every input gives 0)' : String(+best.q.toFixed(4))),
      row('Entanglement-assisted capacity C_E (bits per use)', fmt(best.value)),
      row('Classical capacity C, no shared entanglement (bits per use)', fmt(C)),
      row('Ratio C_E / C', C > 1e-12 ? fmt(best.value / C) : 'undefined (C = 0)'),
      row('Coherent information S(B) − S(AB) for this input (bits)', fmt(e.coherent)),
      row('Coherent information at the maximally mixed input (bits)', fmt(hashing)),
      row('Achievable quantum rate lower bound (qubits per use)', fmt(Math.max(0, hashing))),
      row('Quantum capacity Q of this channel', p === 0 ? '1 qubit/use (exact)' : p >= 0.25 ? '0 qubits/use (antidegradable; exact)' : 'not known exactly in general; the line above is only a lower bound'),
      row('Precision', 'Entropies in bits, rounded to nine decimal places. The best input population is found by a search and shown to 4 decimals, accurate to about 1e-5; the capacity itself is accurate to the nine decimals shown.'),
    ];
  },
};

const choices = [
  'About 0.08 bit per use: free entanglement does not help a noisy channel',
  'About 0.16 bit per use: entanglement doubles it, as in superdense coding',
  'About 0.21 bit per use: more than double',
] as const;
const startRows = runMathLab(mathLab, { ...defaults(mathLab), p: '0.5', q: '0.5' });
const ce = +startRows.find((r) => r.label.startsWith('Entanglement-assisted capacity C_E (bits'))!.value;
const cc = +startRows.find((r) => r.label.startsWith('Classical capacity C'))!.value;
export const guess = makeGuess({
  question: 'A qubit channel flips with depolarizing error p = 0.5. Without entanglement it carries about 0.08 bit per use. With free shared entanglement, about how many bits per use?',
  choices,
  answer: Math.abs(ce - cc) < 0.01 ? 0 : Math.abs(ce - 2 * cc) < 0.01 ? 1 : 2,
  why: 'Set p to 0.5 and read the two capacities. Entanglement-assisted capacity is about 0.2075 and the classical capacity about 0.0817, a ratio of about 2.5. The factor 2 is not general: here it is about 2.5.',
});
