// Strong subadditivity: the pure math behind the shared MathLab tool. No DOM.
// Sources: Lieb and Ruskai, J. Math. Phys. 14, 1938 (1973): S(ABC) + S(B) <= S(AB) + S(BC) for every state of three
//   quantum systems (proved from Lieb's concavity theorem). Nielsen and Petz, arXiv:quant-ph/0408130 (a short proof).
//   Watrous, The Theory of Quantum Information, 5.2.3 (monotonicity of relative entropy under partial trace implies it).
// Hayden, Jozsa, Petz, Winter, Commun. Math. Phys. 246, 359 (2004), arXiv:quant-ph/0304007, Theorem 6: equality holds iff
//   H_B = ⊕_j H_(b_j^L) ⊗ H_(b_j^R) and rho_ABC = ⊕_j q_j rho_(A b_j^L) ⊗ rho_(b_j^R C) (a quantum Markov chain).
// Conventions (as in quantum.ts):
// - Three qubits A, B, C. A is qubit 0 (left, most significant), C is qubit 2. Index i = 4a + 2b + c.
// - Entropy is in bits (log base 2). S(A|B) = S(AB) - S(B). I(A:C|B) = S(AB) + S(BC) - S(B) - S(ABC): this is the
//   gap in strong subadditivity, and it is never negative.
// - GHZ = (|000> + |111>)/√2. W = (|001> + |010> + |100>)/√3. I/8 is the maximally mixed state of the three qubits.
// - The lab's five families (x is the setting):
//     ghz-noise   x GHZ + (1 - x) I/8.
//     w-noise     x W + (1 - x) I/8.
//     ghz-dephase x GHZ + (1 - x) (|000><000| + |111><111|)/2: x = 0 is the classical copy, x = 1 the pure GHZ.
//     chain       a classical Markov chain A -> B -> C: A is a fair bit, B is A flipped with chance x, C is B flipped with chance x.
//     bell-c      (x Φ+ + (1 - x) I/4) on A and B, times |0><0| on C: C is independent of A and B.
import { makeGuess } from '../guess.ts';
import type { MathLab } from './math-lab.ts';
import { c, add, type Matrix, type State } from '../quantum.ts';
import { entropy } from './entanglement-entropy.ts';
import { eigenvalues, outer, combine } from './separability.ts';

export type Family = 'ghz-noise' | 'w-noise' | 'ghz-dephase' | 'chain' | 'bell-c';
export const FAMILIES: readonly Family[] = ['ghz-noise', 'w-noise', 'ghz-dephase', 'chain', 'bell-c'];

const R2 = Math.SQRT1_2, R3 = 1 / Math.sqrt(3);
const ket = (amps: Record<number, number>): State => Array.from({ length: 8 }, (_, i) => c(amps[i] ?? 0));
const diag = (w: number[]): Matrix => w.map((x, i) => w.map((_, j) => c(i === j ? x : 0)));
export const ghz = (): State => ket({ 0: R2, 7: R2 });
export const wState = (): State => ket({ 1: R3, 2: R3, 4: R3 });
const MIXED = diag(Array(8).fill(1 / 8));

/** The three-qubit density matrix of a family at setting x (0 to 1). */
export function stateOf(family: Family, x: number): Matrix {
  switch (family) {
    case 'ghz-noise': return combine([[x, outer(ghz())], [1 - x, MIXED]]);
    case 'w-noise': return combine([[x, outer(wState())], [1 - x, MIXED]]);
    case 'ghz-dephase': return combine([[x, outer(ghz())], [1 - x, diag([0.5, 0, 0, 0, 0, 0, 0, 0.5])]]);
    case 'chain': {
      const p = (a: number, b: number, cc: number) => 0.5 * (b === a ? 1 - x : x) * (cc === b ? 1 - x : x);
      return diag(Array.from({ length: 8 }, (_, i) => p((i >> 2) & 1, (i >> 1) & 1, i & 1)));
    }
    case 'bell-c': {
      const bell: State = [c(R2), c(0), c(0), c(R2)];
      const ab = combine([[x, outer(bell)], [1 - x, diag([0.25, 0.25, 0.25, 0.25])]]);
      // times |0><0| on C: index 4a + 2b + c with c = 0 uses the even indices
      return Array.from({ length: 8 }, (_, i) => Array.from({ length: 8 }, (_, j) => (i & 1) || (j & 1) ? c(0) : ab[i >> 1][j >> 1]));
    }
  }
}

/** The reduced state on the listed qubits (kept in the order given), by tracing out the others. */
export function marginal(rho: Matrix, keep: number[]): Matrix {
  const bits = (i: number) => [(i >> 2) & 1, (i >> 1) & 1, i & 1];
  const traced = [0, 1, 2].filter((q) => !keep.includes(q));
  const n = 1 << keep.length;
  const out: Matrix = Array.from({ length: n }, () => Array.from({ length: n }, () => c(0)));
  for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) {
    const bi = bits(i), bj = bits(j);
    if (traced.some((q) => bi[q] !== bj[q])) continue;
    const ki = keep.reduce((t, q) => t * 2 + bi[q], 0), kj = keep.reduce((t, q) => t * 2 + bj[q], 0);
    out[ki][kj] = add(out[ki][kj], rho[i][j]);
  }
  return out;
}

/** Von Neumann entropy in bits: Shannon entropy of the eigenvalues; float dust below 0 counts as 0. */
export const vonNeumann = (m: Matrix): number => entropy(eigenvalues(m).map((x) => Math.max(0, x)));

export type SsaNumbers = { abc: number; ab: number; bc: number; b: number; a: number; cc: number; ac: number; left: number; right: number; gap: number; aGivenB: number; aGivenBC: number };
/** Every entropy the lesson uses, for a three-qubit state. */
export function numbers(rho: Matrix): SsaNumbers {
  const abc = vonNeumann(rho), ab = vonNeumann(marginal(rho, [0, 1])), bc = vonNeumann(marginal(rho, [1, 2]));
  const b = vonNeumann(marginal(rho, [1])), a = vonNeumann(marginal(rho, [0])), cc = vonNeumann(marginal(rho, [2])), ac = vonNeumann(marginal(rho, [0, 2]));
  return { abc, ab, bc, b, a, cc, ac, left: abc + b, right: ab + bc, gap: ab + bc - b - abc, aGivenB: ab - b, aGivenBC: abc - bc };
}

const row = (label: string, value: string | number) => ({ label, value: String(value) });
const fmt = (x: number) => String(Number(x.toFixed(9)) + 0);
const NAMES: Record<Family, string> = {
  'ghz-noise': 'GHZ plus white noise: x |GHZ⟩⟨GHZ| + (1 − x) I/8',
  'w-noise': 'W plus white noise: x |W⟩⟨W| + (1 − x) I/8',
  'ghz-dephase': 'GHZ losing its coherence: x |GHZ⟩⟨GHZ| + (1 − x)(|000⟩⟨000| + |111⟩⟨111|)/2',
  chain: 'classical chain A to B to C, each step flips with chance x',
  'bell-c': 'Bell pair A,B (weight x, rest I/4) times an independent C = |0⟩',
};
const XS = ['0', '0.25', '0.5', '0.75', '1'];

export const mathLab: MathLab = {
  controls: [
    { key: 'family', label: 'Three-qubit state', initial: 'ghz-dephase', options: FAMILIES.map((f) => ({ value: f, label: NAMES[f].split(':')[0] })) },
    { key: 'x', label: 'Setting x (weight of the quantum part, or flip chance for the chain)', initial: '1', options: XS.map((v) => ({ value: v, label: v })) },
  ],
  run: (v) => {
    const f = v.family as Family, x = +v.x, n = numbers(stateOf(f, x));
    const equal = Math.abs(n.gap) < 1e-9;
    return [
      row('State', NAMES[f] + ', x = ' + x),
      row('S(ABC) (bits)', fmt(n.abc)),
      row('S(B) (bits)', fmt(n.b)),
      row('S(AB) (bits)', fmt(n.ab)),
      row('S(BC) (bits)', fmt(n.bc)),
      row('Left side S(ABC) + S(B)', fmt(n.left)),
      row('Right side S(AB) + S(BC)', fmt(n.right)),
      row('Gap I(A:C|B) = right − left', fmt(Math.abs(n.gap) < 1e-9 ? 0 : n.gap)),
      row('Strong subadditivity says gap ≥ 0', equal ? 'Equality here: the gap is 0 to within 1e-9.' : 'Strict inequality here: the gap is above 0.'),
      row('S(A|B) = S(AB) − S(B) (bits)', fmt(n.aGivenB)),
      row('S(A|BC) = S(ABC) − S(BC) (bits)', fmt(n.aGivenBC)),
      row('Adding C to the condition never raises it', n.aGivenBC <= n.aGivenB + 1e-9 ? 'S(A|BC) ≤ S(A|B): yes' : 'S(A|BC) ≤ S(A|B): NO'),
      row('Precision', 'Eigenvalues by Jacobi rotations. Entropies in bits, rounded to nine decimal places; gaps below 1e-9 are shown as 0.'),
    ];
  },
};

const choices = [
  'About 0: given B, nothing links A and C',
  'Exactly 1 bit',
  'Negative: quantum entropies can break the classical rule',
] as const;
const g = numbers(stateOf('ghz-dephase', 1)).gap;
export const guess = makeGuess({
  question: 'A, B, C are three qubits in the pure GHZ state. What is the gap S(AB) + S(BC) − S(B) − S(ABC)?',
  choices,
  answer: Math.abs(g - 1) < 1e-9 ? 1 : g < -1e-9 ? 2 : 0,
  why: 'Choose "GHZ losing its coherence" with x = 1. S(ABC) is 0 and the other three entropies are 1, so the gap is 1 bit, never negative. Lower x to 0: the classical copy has gap 0.',
});
