// Superdense coding: the pure math behind the shared MathLab tool. No DOM.
// Sources: Bennett and Wiesner, PRL 69, 2881 (1992) (the protocol); Nielsen and Chuang 2.3 and Watrous, Understanding
// Quantum Information and Computation, "Superdense coding" (the circuit); Holevo 1973 (the limit without a shared pair);
// Bennett, Shor, Smolin, Thapliyal, IEEE TIT 48, 2637 (2002) (a noiseless qubit carries at most 2 bits even with unlimited
// shared entanglement: its entanglement-assisted capacity is 2).
// Conventions (as in quantum.ts):
// - Two qubits. Alice holds qubit 0 (left), Bob holds qubit 1. Index i = 2a + b: in |ab> Alice's bit is on the left.
// - The shared pair is |Φ+> = (|00> + |11>)/√2, made by H on qubit 0 then CNOT 0 -> 1 (as in the bell-states lesson).
// - Message m1 m2. Alice applies Z^m1 X^m2 to her qubit (X first, then Z): 00 -> I, 01 -> X, 10 -> Z, 11 -> ZX.
//   That gives Φ+, Ψ+, Φ-, Ψ-, with Ψ- = (|01> - |10>)/√2 (ZX = iY, and the global phase i does not matter).
// - Bob decodes with CNOT 0 -> 1 then H on qubit 0, and reads qubit 0, then qubit 1. That is the Bell-state circuit run
//   backwards, so the Bell state labelled m1 m2 goes to |m1 m2>.
// - The noisy pair is the Werner-type mix rho_w = w |Φ+><Φ+| + (1 - w) I/4. Alice's gate and Bob's decoder are unitary and
//   I/4 is unchanged by them, so Bob's odds are w (odds from the pure pair) + (1 - w)/4.
// - Entropy is in bits (log base 2).
import { makeGuess } from '../guess.ts';
import { defaults, runMathLab, type MathLab } from './math-lab.ts';
import { c, apply1, cnot, basis, inner, abs2, H, X, Z, type State, type Matrix } from '../quantum.ts';
import { entropy } from './entanglement-entropy.ts';
import { eigenvalues, outer, combine } from './separability.ts';

export const MESSAGES = ['00', '01', '10', '11'] as const;
export type Message = (typeof MESSAGES)[number];

/** |Φ+> = (|00> + |11>)/√2: H on qubit 0, then CNOT 0 -> 1. */
export const sharedPair = (): State => cnot(apply1(basis(2, 0), H, 0, 2), 0, 1, 2);

/** Alice's step: X on her qubit if the second bit is 1, then Z if the first bit is 1. Only qubit 0 is touched. */
export function aliceEncode(pair: State, m: Message): State {
  let s = pair;
  if (m[1] === '1') s = apply1(s, X, 0, 2);
  if (m[0] === '1') s = apply1(s, Z, 0, 2);
  return s;
}

/** Bob's step on both qubits: CNOT 0 -> 1, H on qubit 0. Returns the odds of reading 00, 01, 10, 11. */
export function bobOdds(state: State): number[] {
  const s = apply1(cnot(state, 0, 1, 2), H, 0, 2);
  return s.map(abs2);
}

/** Odds that Bob reads 00, 01, 10, 11 when Alice sent m and the pair is the mix with weight w of the Bell pair. */
export const oddsFor = (m: Message, w: number): number[] =>
  bobOdds(aliceEncode(sharedPair(), m)).map((p) => w * p + (1 - w) / 4);

/** The four Bell states by their standard formulas, as plain amplitude lists (for naming a state, not for the protocol). */
const R = Math.SQRT1_2;
const BELL: [string, number[]][] = [
  ['Φ+ = (|00⟩ + |11⟩)/√2', [R, 0, 0, R]],
  ['Ψ+ = (|01⟩ + |10⟩)/√2', [0, R, R, 0]],
  ['Φ− = (|00⟩ − |11⟩)/√2', [R, 0, 0, -R]],
  ['Ψ− = (|01⟩ − |10⟩)/√2', [0, R, -R, 0]],
];
/** Which Bell state a two-qubit state is (overlap 1 up to a global phase), or its largest-overlap guess. */
export function bellName(state: State): string {
  let best = BELL[0][0], top = -1;
  for (const [name, amps] of BELL) {
    const f = abs2(inner(amps.map((a) => ({ re: a, im: 0 })), state));
    if (f > top) { top = f; best = name; }
  }
  return best;
}

/** Alice's qubit alone: the 2 by 2 reduced state of qubit 0. Returned as [rho00, rho01 (re, im), rho11]. */
export function sentQubit(state: State, w: number): { z: number; x: number; y: number } {
  // rho_A[a][b] = sum_k s[a,k] conj(s[b,k]); the noise part is I/2.
  let r00 = 0, r11 = 0, r01re = 0, r01im = 0;
  for (let k = 0; k < 2; k++) {
    const a = state[k], b = state[2 + k];
    r00 += abs2(a); r11 += abs2(b);
    r01re += a.re * b.re + a.im * b.im; r01im += a.im * b.re - a.re * b.im;
  }
  return { z: w * (r00 - r11), x: w * 2 * r01re, y: -w * 2 * r01im };
}

/** Bits per sent qubit with this decoder and four equally likely messages: I(X;Y) = H(Y) - H(Y|X). */
export function bitsPerQubit(w: number): number {
  const rows = MESSAGES.map((m) => oddsFor(m, w));
  const avg = [0, 1, 2, 3].map((j) => rows.reduce((t, r) => t + r[j], 0) / 4);
  return entropy(avg) - rows.reduce((t, r) => t + entropy(r), 0) / 4;
}

const QUARTER: Matrix = [0, 1, 2, 3].map((i) => [0, 1, 2, 3].map((j) => c(i === j ? 0.25 : 0)));
const S_OF = (r: Matrix) => entropy(eigenvalues(r).map((x) => Math.max(0, x)));

/** The Holevo quantity of the four states Bob holds (both qubits) for equally likely messages, from the density matrices. */
export function holevoBob(w: number): number {
  const mats = MESSAGES.map((m) => combine([[w, outer(aliceEncode(sharedPair(), m))], [1 - w, QUARTER]]));
  const avg = combine(mats.map((r) => [0.25, r] as [number, Matrix]));
  return S_OF(avg) - mats.reduce((t, r) => t + S_OF(r), 0) / 4;
}

/** The Holevo quantity of the sent qubit alone: all four reduced states are I/2 (Bloch length 0), so it is 0 for every w. */
export function holevoSent(w: number): number {
  const states = MESSAGES.map((m) => sentQubit(aliceEncode(sharedPair(), m), w));
  const len = (b: { x: number; y: number; z: number }) => Math.hypot(b.x, b.y, b.z);
  const mean = { x: states.reduce((t, s) => t + s.x, 0) / 4, y: states.reduce((t, s) => t + s.y, 0) / 4, z: states.reduce((t, s) => t + s.z, 0) / 4 };
  const S = (l: number) => entropy([(1 + l) / 2, (1 - l) / 2]);
  return S(len(mean)) - states.reduce((t, s) => t + S(len(s)), 0) / 4;
}

/** With no shared pair: Bob holds only Alice's qubit (dimension d = 2), 4 equally likely messages. Any POVM gives at most d/4. */
export const noPairGuessBound = (messages = 4, dimension = 2): number => dimension / messages;

const row = (label: string, value: string | number) => ({ label, value: String(value) });
const fmt = (x: number) => String(Number(x.toFixed(9)));
const GATE: Record<Message, string> = { '00': 'none (I)', '01': 'X', '10': 'Z', '11': 'X, then Z (ZX)' };
const WS = ['1', '0.9', '0.75', '0.5', '0.25', '0'];

export const mathLab: MathLab = {
  controls: [
    { key: 'msg', label: 'Message Alice wants to send (2 bits)', initial: '10', options: MESSAGES.map((m) => ({ value: m, label: m + ': ' + GATE[m] })) },
    { key: 'w', label: 'Pair quality w (1 = perfect Bell pair, 0 = no correlation left)', initial: '1', options: WS.map((v) => ({ value: v, label: v })) },
  ],
  run: (v) => {
    const m = v.msg as Message, w = +v.w;
    const pure = aliceEncode(sharedPair(), m), odds = oddsFor(m, w), sent = sentQubit(pure, w);
    const right = odds[MESSAGES.indexOf(m)];
    return [
      row('Shared state before Alice acts', w === 1 ? 'Bell pair Φ+ = (|00⟩ + |11⟩)/√2' : w + ' Φ+ + ' + fmt(1 - w) + ' I/4 (Alice keeps qubit 0, Bob qubit 1)'),
      row('Alice applies to her qubit', GATE[m]),
      row('Pair after Alice (the Φ+ part)', bellName(pure)),
      row('Qubit in transit alone: Bloch vector length', fmt(Math.hypot(sent.x, sent.y, sent.z))),
      row('Bob reads 00 with ideal probability', fmt(odds[0])),
      row('Bob reads 01 with ideal probability', fmt(odds[1])),
      row('Bob reads 10 with ideal probability', fmt(odds[2])),
      row('Bob reads 11 with ideal probability', fmt(odds[3])),
      row('Chance Bob reads both bits right', fmt(right)),
      row('Bits per sent qubit, this decoder, 4 equal messages', fmt(bitsPerQubit(w))),
      row('Holevo quantity of the two qubits Bob holds (bits)', fmt(holevoBob(w))),
      row('Holevo quantity of the sent qubit alone (bits)', fmt(holevoSent(w))),
      row('With no shared pair: bits per qubit, at most', 1),
      row('With no shared pair: chance to name both bits, at most', fmt(noPairGuessBound())),
      row('Precision', 'Ideal probabilities, no shots. Entropies in bits, rounded to nine decimal places.'),
    ];
  },
};

const choices = [
  'At most 1 bit, because a qubit carries at most one bit',
  '2 bits',
  'As many bits as Alice wants, since a qubit has infinitely many states',
] as const;
const starting = runMathLab(mathLab, { msg: '10', w: '1' });
const startBits = +starting.find((r) => r.label.startsWith('Bits per sent qubit'))!.value;
export const guess = makeGuess({
  question: 'Alice and Bob share a perfect Bell pair. Alice sends Bob just one qubit. How many classical bits can Bob read?',
  choices,
  answer: Math.abs(startBits - 2) < 1e-9 ? 1 : Math.abs(startBits - 1) < 1e-9 ? 0 : 2,
  why: 'With pair quality 1, Bob reads the sent message with probability 1, so he gets 2 bits. The limit of 1 bit holds only without a shared pair: see the row "With no shared pair: bits per qubit, at most", which shows 1.',
});
