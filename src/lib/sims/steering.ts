import { makeGuess } from '../guess.ts';
import { c, add, scale, mul, kron, matMul, X, Y, Z, type Matrix, type State } from '../quantum.ts';
import { eigenvalues, partialTransposeB } from './separability.ts';
import type { MathLab } from './math-lab.ts';
import { defaults, runMathLab } from './math-lab.ts';

// Steering for the two-qubit Werner state rho(p) = p |psi-><psi-| + (1 - p) I/4, with the singlet
// |psi-> = (|01> - |10>)/sqrt2. Alice is untrusted and measures along unit vectors m_k; Bob is trusted.
// - Linear steering test (Saunders et al. 2010; Cavalcanti et al. 2009; Uola et al. 2020, eq. 10): if Bob's qubit
//   has a local hidden state, then for any n axes
//     sum_k <a_k (x) -(m_k . sigma)>  <=  L = max over signs s_k = +-1 of | sum_k s_k m_k |.
//   Proof: for a hidden state with Bloch vector r (|r| <= 1) and Alice's answers a_k = +-1, the sum is
//   -(sum_k a_k m_k) . r <= |sum_k a_k m_k|. Bob uses the anti-aligned observable -(m_k . sigma) (the singlet is
//   anticorrelated), so the quantum value is n p.
// - Thresholds, all for projective measurements, are constants here, not calculated:
//   steerable exactly when p > 1/2 (Wiseman, Jones, Doherty 2007); Bell-local model known through
//   0.6874 (rounded down from Designolle et al. 2023); peer-reviewed violation above 0.6961
//   (rounded up from Designolle et al. 2023, L/Q = 0.69606..., and 2026, 1/1.43670 = 0.69604...);
//   violation above 0.69505 only from the Márton et al. 2026 preprint (not peer reviewed; its vector
//   witness checked with exact arithmetic and its exact search rerun, rounded up).
export const STEER_ALL_PROJECTIVE = 1 / 2;
export const BELL_LOCAL_UP_TO = 0.6874;
export const BELL_VIOLATED_ABOVE = 0.69505;
export const BELL_VIOLATED_PUBLISHED_ABOVE = 0.6961;
const EPS = 1e-12;
const phi = (1 + Math.sqrt(5)) / 2;
const unit = (v: number[]): number[] => { const l = Math.hypot(...v); return v.map(x => x / l); };

/** One axis from each antipodal pair of an octahedron's vertices (3), icosahedron's (6) or dodecahedron's (10). */
export const AXES: Record<string, number[][]> = {
  '2': [[1, 0, 0], [0, 0, 1]],
  '3': [[1, 0, 0], [0, 1, 0], [0, 0, 1]],
  '6': [[0, 1, phi], [0, 1, -phi], [1, phi, 0], [1, -phi, 0], [phi, 0, 1], [-phi, 0, 1]].map(unit),
  '10': [[1, 1, 1], [1, 1, -1], [1, -1, 1], [-1, 1, 1], [0, 1 / phi, phi], [0, 1 / phi, -phi], [1 / phi, phi, 0], [1 / phi, -phi, 0], [phi, 0, 1 / phi], [-phi, 0, 1 / phi]].map(unit),
};

/** L = max over all sign choices of the length of sum_k s_k m_k. */
export function unsteerableBound(axes: number[][]): number {
  let best = 0;
  for (let mask = 0; mask < 1 << axes.length; mask++) {
    const s = [0, 0, 0];
    axes.forEach((m, k) => { const sign = (mask >> k) & 1 ? -1 : 1; for (let i = 0; i < 3; i++) s[i] += sign * m[i]; });
    best = Math.max(best, Math.hypot(...s));
  }
  return best;
}

const lin = (p: number, A: Matrix, q: number, B: Matrix): Matrix => A.map((row, i) => row.map((x, j) => add(scale(x, p), scale(B[i][j], q))));
/** m . sigma */
export const along = (m: number[]): Matrix => lin(1, lin(m[0], X, m[1], Y), m[2], Z);
const outer = (s: State): Matrix => s.map(a => s.map(b => mul(a, c(b.re, -b.im))));
/** rho(p) = p |psi-><psi-| + (1 - p) I/4 */
export function werner(p: number): Matrix {
  const s = outer([c(0), c(Math.SQRT1_2), c(-Math.SQRT1_2), c(0)]);
  return s.map((row, i) => row.map((x, j) => add(scale(x, p), c(i === j ? (1 - p) / 4 : 0))));
}
const tr = (m: Matrix): number => m.reduce((t, row, i) => t + row[i].re, 0);
const expect = (rho: Matrix, op: Matrix): number => tr(matMul(rho, op));

export type Status = 0 | 1 | 2 | 3 | 4 | 5;
export const STATUS_TEXT: Record<Status, string> = {
  0: 'Separable: no entanglement.',
  1: 'Entangled, but not steerable with projective measurements (a local hidden state model exists). No Bell violation either.',
  2: 'Steerable, yet a local hidden variable model reproduces every projective-measurement Bell test.',
  3: 'Steerable. The displayed projective Bell bounds do not classify this p.',
  4: 'Steerable. A 2026 preprint reports a Bell violation here; not yet peer reviewed.',
  5: 'Steerable and Bell nonlocal: a Bell inequality violation with projective measurements is known.',
};
/** Where p sits: 0 separable, 1 entangled only, 2 steerable with a Bell-local model, 3 steerable and not classified by displayed Bell cutoffs, 4 Bell violation from the preprint only, 5 Bell nonlocal (peer reviewed). */
export function status(p: number): Status {
  const negativity = (1 - 3 * p) / 4; // smallest eigenvalue of the partial transpose
  if (negativity >= -EPS) return 0;
  if (p <= STEER_ALL_PROJECTIVE + EPS) return 1;
  if (p <= BELL_LOCAL_UP_TO) return 2;
  if (p <= BELL_VIOLATED_ABOVE) return 3;
  if (p <= BELL_VIOLATED_PUBLISHED_ABOVE) return 4;
  return 5;
}

export type Result = { negativity: number; score: number; bound: number; n: number; chsh: number };
export function run(p: number, axes: number[][]): Result {
  const rho = werner(p);
  const negativity = eigenvalues(partialTransposeB(rho))[0];
  // quantum value of sum_k <a_k (x) B_k> with B_k = -(m_k . sigma): the singlet is anticorrelated
  const score = axes.reduce((t, m) => t - expect(rho, kron(along(m), along(m))), 0);
  const bound = unsteerableBound(axes);
  // CHSH with the best nontrivial spin axes: Alice Z and X, Bob -(Z + X)/sqrt2 and -(Z - X)/sqrt2
  const r = Math.SQRT1_2, B0 = lin(-r, Z, -r, X), B1 = lin(-r, Z, r, X);
  const chsh = expect(rho, kron(Z, lin(1, B0, 1, B1))) + expect(rho, kron(X, lin(1, B0, -1, B1)));
  return { negativity, score, bound, n: axes.length, chsh };
}

const fmt = (x: number): string => String(Number(x.toFixed(9))).replace('-', '−');
const row = (label: string, value: string | number) => ({ label, value: String(value) });
const yes = (b: boolean) => (b ? 'yes' : 'no');
const parseP = (s: string): number => (s === '1/3' ? 1 / 3 : Number(s));

export const mathLab: MathLab = {
  controls: [
    { key: 'p', label: 'Singlet weight p (the rest is white noise)', initial: '0.6',
      options: ['0.2', '1/3', '0.4', '0.5', '0.6', '0.6874', '0.69', '0.69505', '0.6951', '0.7', '0.75', '1'].map(v => ({ value: v, label: v })) },
    { key: 'axes', label: "Number of measurement axes Alice uses in the test", initial: '3',
      options: [{ value: '2', label: '2 axes (x, z)' }, { value: '3', label: '3 axes (x, y, z)' }, { value: '6', label: '6 axes (icosahedron)' }, { value: '10', label: '10 axes (dodecahedron)' }] },
  ],
  run: vals => {
    const p = parseP(vals.p), n = vals.axes, r = run(p, AXES[n]), st = status(p);
    return [
      row('State', 'ρ = p|ψ−⟩⟨ψ−| + (1 − p) I/4, singlet |ψ−⟩ = (|01⟩ − |10⟩)/√2, p = ' + fmt(p)),
      row('Smallest eigenvalue of the partial transpose, (1 − 3p)/4', fmt(r.negativity)),
      row('Entangled? (PPT test, exact for two qubits)', yes(r.negativity < -EPS)),
      row('Linear steering test with ' + n + ' axes: score with Bob’s outcomes reversed', fmt(r.score)),
      row('Largest value if Bob\'s qubit has a local hidden state', fmt(r.bound)),
      row('This test shows steering?', yes(r.score > r.bound + EPS)),
      row('This test shows steering when p is above', fmt(r.bound / r.n)),
      row('All projective measurements: steerable exactly when p is above (Wiseman, Jones, Doherty 2007, published)', fmt(STEER_ALL_PROJECTIVE)),
      row('Steerable when arbitrary projective choices are allowed?', yes(p > STEER_ALL_PROJECTIVE + EPS)),
      row('CHSH value with the best nontrivial spin axes', fmt(r.chsh)),
      row('CHSH above the local bound 2?', yes(r.chsh > 2 + 1e-9)),
      row('Bell nonlocality, projective measurements (conservative cutoffs)', 'local model guaranteed for p ≤ ' + fmt(BELL_LOCAL_UP_TO) + '; violation for p > ' + fmt(BELL_VIOLATED_ABOVE) + ' from a 2026 preprint (not peer reviewed; its exact search was rerun here); peer-reviewed bound: p above about ' + fmt(BELL_VIOLATED_PUBLISHED_ABOVE) + '; exact threshold unknown'),
      row('Where this state sits', STATUS_TEXT[st]),
      row('Precision', 'Matrix calculation, no shots, rounded to nine decimal places. Projective measurements only; the Bell cutoffs use the 2023 published local model, the published violation bounds (2023, 2026) and a 2026 preprint violation bound (not peer reviewed), not calculated here.'),
    ];
  },
};

const choices = [
  'Separable: this much noise removes all entanglement',
  'Entangled, but not steerable',
  'Steerable, yet a local model reproduces every projective-measurement Bell test',
  'Bell nonlocal: some Bell inequality is violated',
] as const;
// Status 3 (p above 0.6874 through 0.69505) has no choice: the displayed cutoffs do not classify it.
// Status 4 (p above 0.69505 through 0.6961) has no choice either: only a preprint classifies it.
const toChoice: Record<Status, number | null> = { 0: 0, 1: 1, 2: 2, 3: null, 4: null, 5: 3 };
const answerFor = (p: number): number => { const k = toChoice[status(p)]; if (k === null) throw new RangeError('no guess answer where peer-reviewed bounds do not classify p'); return k; };
const starting = runMathLab(mathLab, defaults(mathLab));
if (starting.length === 0) throw new Error('lab did not run');
export const guess = makeGuess({
  question: 'A pair is the singlet with probability 0.6 and white noise otherwise. Which statement is true?',
  choices,
  answer: answerFor(0.6),
  why: 'At p = 0.6 the partial transpose is negative (entangled) and the 3-axis test already shows steering (above 1/√3 ≈ 0.577), but CHSH needs p above 1/√2 ≈ 0.707 and a local model is guaranteed through 0.6874. Set p to 0.6 and compare the rows.',
});
