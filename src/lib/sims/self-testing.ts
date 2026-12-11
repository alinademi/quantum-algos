import { makeGuess } from '../guess.ts';
import { c, scale, add, kron, matMul, matVec, inner, tensor, norm2, plus, ket1, I, X, Z, type Matrix, type State } from '../quantum.ts';
import type { MathLab } from './math-lab.ts';
import { defaults, runMathLab } from './math-lab.ts';

// Self-testing, shown by comparing devices that give the same statistics.
// - A dial at angle t (degrees) measures A(t) = cos 2t Z + sin 2t X, answer 0 for eigenvalue +1 (as in the Bell test lesson).
// - A device is a state and, for each side, two +-1 observables for the two questions. Alice's and Bob's measured
//   qubits are qubits 0 and 1. A device may carry two more qubits (qubit 2 with Alice, qubit 3 with Bob) that no
//   measurement touches: "junk".
// - p(a, b | x, y) = <psi| Pi_a^x (x) Pi_b^y |psi> with Pi_a = (I + (-1)^a A)/2. E_xy = P(a = b) - P(a != b).
const RAD = Math.PI / 180;
export type Bit = 0 | 1;
const lin = (p: number, A: Matrix, q: number, B: Matrix): Matrix => A.map((row, i) => row.map((x, j) => add(scale(x, p), scale(B[i][j], q))));
export const dial = (t: number): Matrix => lin(Math.cos(2 * t * RAD), Z, Math.sin(2 * t * RAD), X);
const neg = (m: Matrix): Matrix => m.map(row => row.map(x => scale(x, -1)));

export type Device = { id: string; label: string; text: string; pair: State; junk?: State; alice: [Matrix, Matrix]; bob: [Matrix, Matrix] };

const phiPlus: State = [c(Math.SQRT1_2), c(0), c(0), c(Math.SQRT1_2)];
const singletState: State = [c(0), c(Math.SQRT1_2), c(-Math.SQRT1_2), c(0)];
const THETA = 30;
const partialState: State = [c(Math.cos(THETA * RAD)), c(0), c(0), c(Math.sin(THETA * RAD))];
// best Bob dials for cos t|00> + sin t|11> with Alice at Z and X: Bloch angle xi with tan xi = sin 2 theta
const XI_DEG = Math.atan(Math.sin(2 * THETA * RAD)) / RAD;

export const DEVICES: readonly Device[] = [
  { id: 'textbook', label: 'Textbook: Φ+, Alice measures Z and X, Bob (Z + X)/√2 and (Z − X)/√2', text: 'Pair |Φ+⟩ = (|00⟩ + |11⟩)/√2. Alice: Z and X. Bob: (Z + X)/√2 and (Z − X)/√2.',
    pair: phiPlus, alice: [dial(0), dial(45)], bob: [dial(22.5), dial(-22.5)] },
  { id: 'singlet', label: 'Singlet instead of Φ+, Bob swaps his answer labels', text: 'Pair |ψ−⟩ = (|01⟩ − |10⟩)/√2, a different state vector. Alice: Z and X. Bob: −(Z + X)/√2 and −(Z − X)/√2.',
    pair: singletState, alice: [dial(0), dial(45)], bob: [neg(dial(22.5)), neg(dial(-22.5))] },
  { id: 'junk', label: 'Φ+ plus an extra qubit on each side that nothing measures', text: 'Pair |Φ+⟩ on qubits 0 and 1, plus |+⟩ on Alice\'s extra qubit and |1⟩ on Bob\'s extra qubit. Same measurements as the textbook device.',
    pair: phiPlus, junk: tensor(plus(), ket1()), alice: [dial(0), dial(45)], bob: [dial(22.5), dial(-22.5)] },
  { id: 'partial', label: 'Partially entangled pair, best dials for it', text: 'Pair cos 30°|00⟩ + sin 30°|11⟩. Alice: Z and X. Bob: the two dials that score best for this state.',
    pair: partialState, alice: [dial(0), dial(45)], bob: [dial(XI_DEG / 2), dial(-XI_DEG / 2)] },
  { id: 'product', label: 'No entanglement: both sides measure Z on |00⟩', text: 'Pair |00⟩, a product state. Everyone always measures Z.',
    pair: [c(1), c(0), c(0), c(0)], alice: [dial(0), dial(0)], bob: [dial(0), dial(0)] },
];

const state = (d: Device): State => (d.junk ? tensor(d.pair, d.junk) : d.pair);
const nQubits = (d: Device): number => (d.junk ? 4 : 2);
const pad = (m: Matrix, d: Device, side: 'a' | 'b' | 'ab', other?: Matrix): Matrix => {
  const left = side === 'b' ? I : m, right = side === 'a' ? I : side === 'b' ? m : other!;
  const k = kron(left, right);
  return d.junk ? kron(k, kron(I, I)) : k;
};
const exp = (op: Matrix, psi: State): number => inner(psi, matVec(op, psi)).re;
const proj = (A: Matrix, a: Bit): Matrix => lin(0.5, I, a === 0 ? 0.5 : -0.5, A);
const bits: Bit[] = [0, 1];

/** p(a, b | x, y) */
export function prob(d: Device, a: Bit, b: Bit, x: Bit, y: Bit): number {
  return exp(pad(proj(d.alice[x], a), d, 'ab', proj(d.bob[y], b)), state(d));
}
export const correlator = (d: Device, x: Bit, y: Bit): number => bits.reduce<number>((t, a) => t + bits.reduce<number>((u, b) => u + (a === b ? 1 : -1) * prob(d, a, b, x, y), 0), 0);
export const chshValue = (d: Device): number => correlator(d, 0, 0) + correlator(d, 0, 1) + correlator(d, 1, 0) - correlator(d, 1, 1);
export const TSIRELSON = 2 * Math.SQRT2;

/** The 16 probabilities, ordered by (x, y), then (a, b). */
export const table = (d: Device): number[] => bits.flatMap(x => bits.flatMap(y => bits.flatMap(a => bits.map(b => prob(d, a, b, x as Bit, y as Bit)))));
const textbook = DEVICES[0];
export const maxDifference = (d: Device, ref: Device = textbook): number => Math.max(...table(d).map((p, i) => Math.abs(p - table(ref)[i])));

const sizeOf = (op: Matrix, psi: State): number => Math.sqrt(norm2(matVec(op, psi)));
const anti = (A: Matrix, B: Matrix): Matrix => lin(1, matMul(A, B), 1, matMul(B, A));
/** || (A0 A1 + A1 A0) psi ||: zero when the two observables anticommute on the state. */
export const aliceAnticommutator = (d: Device): number => sizeOf(pad(anti(d.alice[0], d.alice[1]), d, 'a'), state(d));
export const bobAnticommutator = (d: Device): number => sizeOf(pad(anti(d.bob[0], d.bob[1]), d, 'b'), state(d));
/** || B psi - S psi || with B the CHSH operator and S its largest possible value 2 sqrt2: zero when psi reaches the bound. */
export function bellResidual(d: Device): number {
  const [a0, a1] = d.alice, [b0, b1] = d.bob;
  const op = add2(pad(a0, d, 'ab', lin(1, b0, 1, b1)), pad(a1, d, 'ab', lin(1, b0, -1, b1)));
  const psi = state(d), bpsi = matVec(op, psi);
  return Math.sqrt(norm2(bpsi.map((z, i) => ({ re: z.re - TSIRELSON * psi[i].re, im: z.im - TSIRELSON * psi[i].im }))));
}
const add2 = (A: Matrix, B: Matrix): Matrix => lin(1, A, 1, B);
/** |<Phi+|pair>|^2 for the pair's own two-qubit state vector. */
export const overlapWithPhiPlus = (d: Device): number => { const z = inner(phiPlus, d.pair); return z.re * z.re + z.im * z.im; };

const fmt = (x: number): string => String(Number(x.toFixed(9))).replace('-', '−');
const row = (label: string, value: string | number) => ({ label, value: String(value) });
const find = (id: string): Device => { const d = DEVICES.find(x => x.id === id); if (!d) throw new RangeError('unknown device'); return d; };

export const mathLab: MathLab = {
  controls: [{ key: 'device', label: 'Device', initial: 'textbook', options: DEVICES.map(d => ({ value: d.id, label: d.label })) }],
  run: vals => {
    const d = find(vals.device), S = chshValue(d), diff = maxDifference(d);
    const at = Math.abs(S - TSIRELSON) < 1e-9;
    const verdict = at ? 'S = 2√2: the exact CHSH self-test applies to these true probabilities. Under a quantum tensor-product realization, separate devices that cannot communicate, and free inputs, the state contains a maximally entangled qubit pair up to local isometries, with anticommuting measurement actions on the state and possible unused parts. No i.i.d. rounds are required for the exact theorem; they can help estimate a fixed distribution from finite data.'
      : S > 2 + 1e-9 ? 'S is above 2 but below 2√2: the exact maximal-score self-test does not apply. The CHSH value alone does not identify the state; the full table of probabilities can carry more information.'
      : 'S is at most 2: this device has a local deterministic table, and the score alone cannot certify entanglement.';
    const pairs = bits.flatMap(x => bits.map(y => [x, y] as const));
    return [
      row('Device', d.text),
      row('Qubits in the device', nQubits(d)),
      ...pairs.map(([x, y]) => row('p(a,b | x=' + x + ', y=' + y + ') for ab = 00, 01, 10, 11', bits.flatMap(a => bits.map(b => fmt(prob(d, a, b, x, y)))).join(', '))),
      row('CHSH value S', fmt(S)),
      row('Local bound 2, Tsirelson bound 2√2', '2 and ' + fmt(TSIRELSON)),
      row('Same 16 probabilities as the textbook device?', diff < 1e-9 ? 'yes (largest difference ' + fmt(diff) + ')' : 'no (largest difference ' + fmt(diff) + ')'),
      row('Overlap |⟨Φ+|pair⟩|² of the pair\'s state vector with Φ+', fmt(overlapWithPhiPlus(d))),
      row('‖(A0A1 + A1A0)ψ‖ for Alice (0 means her two measurements anticommute on the state)', fmt(aliceAnticommutator(d))),
      row('‖(B0B1 + B1B0)ψ‖ for Bob', fmt(bobAnticommutator(d))),
      row('‖(CHSH operator − 2√2)ψ‖ (0 means ψ is at the bound)', fmt(bellResidual(d))),
      row('What the CHSH value says', verdict),
      row('Precision', 'Exact matrix calculation of ideal devices, no shots, rounded to nine decimal places. The isometry itself and robustness to noise are not computed here.'),
    ];
  },
};

const choices = [
  'Exactly the state |Φ+⟩ = (|00⟩ + |11⟩)/√2',
  'One maximally entangled qubit pair, but only up to local isometries (relabelled answers, rotations, unused extras)',
  'Some entangled state, but which one stays unknown',
  'Nothing: a classical device could also score 2√2',
] as const;
const atBound = DEVICES.filter(d => Math.abs(chshValue(d) - TSIRELSON) < 1e-9);
const sameStatistics = atBound.every(d => maxDifference(d) < 1e-9);
const differentVectors = atBound.some(d => overlapWithPhiPlus(d) < 1e-9 || nQubits(d) > 2);
const starting = runMathLab(mathLab, defaults(mathLab));
if (starting.length === 0) throw new Error('lab did not run');
export const guess = makeGuess({
  question: 'A pair of devices scores exactly 2√2 in the CHSH game. What does that prove about the state they used?',
  choices,
  answer: sameStatistics && differentVectors ? 1 : 0,
  why: 'Pick the textbook device, the singlet device and the junk device in turn. All three give the same 16 probabilities and S = 2√2, yet their state vectors differ (the singlet has overlap 0 with Φ+, the junk device has four qubits). The statistics cannot tell them apart, so the claim is "up to local isometries".',
});
