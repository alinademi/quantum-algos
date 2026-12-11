import { makeGuess } from '../guess.ts';
import { c, add, scale, mul, X, Z, H, basis, apply1, cnot, matVec, matMul, kron, inner, type Matrix, type State } from '../quantum.ts';
import { eigenvalues } from './separability.ts';
import type { MathLab } from './math-lab.ts';
import { defaults, runMathLab } from './math-lab.ts';

// The CHSH value S for qubits and for a PR box. Same conventions as the Bell test lesson:
// - A dial at angle t (degrees) measures A(t) = cos 2t Z + sin 2t X, answer 0 for eigenvalue +1.
// - The pair is |Phi+> = (|00> + |11>)/sqrt2, with white noise: rho = v |Phi+><Phi+| + (1 - v) I/4.
// - E_xy = P(a = b) - P(a != b) for questions x, y; S = E00 + E01 + E10 - E11; win chance = 1/2 + S/8.
// - Alice's dials are 0 and delta degrees. Bob's dials are the best for hers: delta/2 and delta/2 - 45.
//   (On the Bloch sphere Alice's axes a0, a1 are 2 delta apart, and Bob's best axes lie along a0 + a1 and a0 - a1.)
const RAD = Math.PI / 180;
export type Bit = 0 | 1;

const lin = (p: number, A: Matrix, q: number, B: Matrix): Matrix => A.map((row, i) => row.map((x, j) => add(scale(x, p), scale(B[i][j], q))));
const diagSum = (m: Matrix): number => m.reduce((t, row, i) => t + row[i].re, 0);

/** The observable of a dial at t degrees. */
export const dial = (t: number): Matrix => lin(Math.cos(2 * t * RAD), Z, Math.sin(2 * t * RAD), X);

/** [A, B] = AB - BA. */
export const commutator = (A: Matrix, B: Matrix): Matrix => lin(1, matMul(A, B), -1, matMul(B, A));

/** The CHSH operator A0 (x) (B0 + B1) + A1 (x) (B0 - B1). */
export function chshOperator(a0: Matrix, a1: Matrix, b0: Matrix, b1: Matrix): Matrix {
  return lin(1, kron(a0, lin(1, b0, 1, b1)), 1, kron(a1, lin(1, b0, -1, b1)));
}

export const bellPair = (): State => cnot(apply1(basis(2, 0), H, 0, 2), 0, 1, 2);

/** The best Bob dials for Alice's dials at 0 and delta degrees. */
export const bobDials = (delta: number): [number, number] => [delta / 2, delta / 2 - 45];

/** The size (largest absolute eigenvalue) of the Hermitian matrix i[A, B]. */
export function commutatorSize(A: Matrix, B: Matrix): number {
  const h = commutator(A, B).map(row => row.map(x => mul(c(0, 1), x)));
  return Math.max(...eigenvalues(h).map(Math.abs));
}

export type Setting = { delta: number; v: number };
export type Chsh = { a: [number, number]; b: [number, number]; S: number; best: number; commA: number; commB: number };

export function chsh({ delta, v }: Setting): Chsh {
  const a: [number, number] = [0, delta], b = bobDials(delta);
  const A = a.map(dial) as [Matrix, Matrix], B = b.map(dial) as [Matrix, Matrix];
  const op = chshOperator(A[0], A[1], B[0], B[1]);
  const psi = bellPair();
  const pure = inner(psi, matVec(op, psi)).re;
  // rho = v |Phi+><Phi+| + (1 - v) I/4, so tr(rho op) = v <Phi+|op|Phi+> + (1 - v) tr(op)/4
  const S = v * pure + (1 - v) * diagSum(op) / 4;
  const best = Math.max(...eigenvalues(op).map(Math.abs));
  return { a, b, S, best, commA: commutatorSize(A[0], A[1]), commB: commutatorSize(B[0], B[1]) };
}

// ---- The PR box: P(a, b | x, y) = 1/2 when a XOR b = x AND y, else 0.
export const prBox = (a: Bit, b: Bit, x: Bit, y: Bit): number => ((a ^ b) === (x & y) ? 0.5 : 0);
const bits: Bit[] = [0, 1];
export const prCorrelator = (x: Bit, y: Bit): number => bits.reduce<number>((t, a) => t + bits.reduce<number>((u, b) => u + (a === b ? 1 : -1) * prBox(a, b, x, y), 0), 0);
export const prValue = (): number => prCorrelator(0, 0) + prCorrelator(0, 1) + prCorrelator(1, 0) - prCorrelator(1, 1);
/** P(Alice answers 0 | x, y): the same for both y means Bob's question tells Alice nothing. */
export const prAliceMarginal = (x: Bit, y: Bit): number => bits.reduce<number>((t, b) => t + prBox(0, b, x, y), 0);

export const TSIRELSON = 2 * Math.SQRT2;

const fmt = (x: number): string => String(Number(x.toFixed(9))).replace('-', '−');
const row = (label: string, value: string | number) => ({ label, value: String(value) });
const parseV = (s: string): number => (s === 'invsqrt2' ? Math.SQRT1_2 : Number(s));

export const mathLab: MathLab = {
  controls: [
    { key: 'delta', label: "Alice's second dial (degrees; her first dial is 0)", initial: '0',
      options: ['0', '15', '30', '45', '60', '75', '90'].map(d => ({ value: d, label: d + '°' })) },
    { key: 'v', label: 'Pair quality v (1 is the ideal pair, less adds white noise)', initial: '1',
      options: [{ value: '1', label: '1 (ideal)' }, { value: '0.9', label: '0.9' }, { value: '0.8', label: '0.8' }, { value: 'invsqrt2', label: '1/√2 ≈ 0.7071' }, { value: '0.5', label: '0.5' }] },
  ],
  run: vals => {
    const delta = Number(vals.delta), v = parseV(vals.v), r = chsh({ delta, v });
    const prS = prValue();
    return [
      row('Pair', 'ρ = v|Φ+⟩⟨Φ+| + (1 − v) I/4 with |Φ+⟩ = (|00⟩ + |11⟩)/√2, v = ' + fmt(v)),
      row("Alice's dials (degrees)", '0 and ' + delta),
      row("Bob's spin-axis dials, best for hers (degrees)", fmt(r.b[0]) + ' and ' + fmt(r.b[1])),
      row('CHSH value S for this pair (spin axes)', fmt(r.S)),
      row('Chance to win the CHSH game, 1/2 + S/8', fmt(0.5 + r.S / 8)),
      row('Above the local bound 2?', r.S > 2 + 1e-9 ? 'yes' : 'no'),
      row('Largest S any state can give with these four dials (largest eigenvalue of the CHSH operator)', fmt(r.best)),
      row("Size of Alice's commutator ‖[A0, A1]‖", fmt(r.commA)),
      row("Size of Bob's commutator ‖[B0, B1]‖", fmt(r.commB)),
      row('Square root of 4 + ‖[A0, A1]‖ × ‖[B0, B1]‖', fmt(Math.sqrt(4 + r.commA * r.commB))),
      row('Tsirelson bound 2√2', fmt(TSIRELSON)),
      row('PR box (not a quantum state): CHSH value S', fmt(prS)),
      row('PR box: chance Alice answers 0, for each question pair (x, y) = 00, 01, 10, 11', [0, 1].flatMap(x => [0, 1].map(y => fmt(prAliceMarginal(x as Bit, y as Bit)))).join(', ')),
      row('Precision', 'Exact matrix calculation, no shots. Numbers rounded to nine decimal places.'),
    ];
  },
};

const choices = ['0° (the same dial twice)', '45°', '90° (as different as dials can be)'] as const;
const scores = [0, 45, 90].map(d => chsh({ delta: d, v: 1 }).S);
const starting = runMathLab(mathLab, defaults(mathLab));
if (starting.length === 0) throw new Error('lab did not run');
export const guess = makeGuess({
  question: "Alice keeps her first dial at 0° and turns her second dial. With an ideal pair and Bob's best spin-axis dials, which second dial gives the highest CHSH value?",
  choices,
  answer: scores.indexOf(Math.max(...scores)),
  why: 'At 0° and at 90° her two measurements are the same measurement up to swapping the answers, so S is at most 2. At 45° they clash as much as two measurements can, and S reaches 2√2. Set the second dial to 45° and compare the commutator sizes.',
});
