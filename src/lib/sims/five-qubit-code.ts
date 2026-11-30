// Five-qubit code [[5,1,3]] and the small Pauli/stabilizer toolkit shared by
// the steane-code, css-codes and transversal-gates sims.
// State vectors use q0 as the most significant bit (leftmost letter of a Pauli string).
import { makeGuess } from '../guess.ts';
import { abs2, c, add, mul, scale, inner, normalize, basis, type State, type C } from '../quantum.ts';
import { initialState, starts, type Start } from './error-correction.ts';
import { InputError, type MathLab } from './math-lab.ts';

const tolerance = 1e-10;

// ---------- Pauli strings (phases are ignored unless stated) ----------

/** Exact action of a Pauli string on a state vector: Y|0> = i|1>, Y|1> = -i|0>. */
export function applyPauli(s: State, pauli: string): State {
  const n = pauli.length;
  if (s.length !== 2 ** n) throw new RangeError('Pauli string and state have different sizes.');
  let flip = 0, signMask = 0, numY = 0;
  for (let q = 0; q < n; q++) {
    const bit = 1 << (n - 1 - q), p = pauli[q];
    if (p === 'X' || p === 'Y') flip |= bit;
    if (p === 'Y' || p === 'Z') signMask |= bit;
    if (p === 'Y') numY++;
  }
  const out: State = new Array(s.length);
  for (let j = 0; j < s.length; j++) {
    let v = s[j], x = j & signMask, parity = 0;
    while (x) { parity ^= 1; x &= x - 1; }
    if (parity) v = c(-v.re, -v.im);
    switch (numY % 4) {
      case 1: v = c(-v.im, v.re); break;
      case 2: v = c(-v.re, -v.im); break;
      case 3: v = c(v.im, -v.re); break;
    }
    out[j ^ flip] = v;
  }
  return out;
}

export const weight = (p: string) => [...p].filter(x => x !== 'I').length;
/** Pauli strings anticommute exactly when an odd number of sites hold two different non-identity letters. */
export const anticommute = (a: string, b: string) =>
  [...a].filter((x, i) => x !== 'I' && b[i] !== 'I' && x !== b[i]).length % 2 === 1;
/** Product of two Pauli strings, ignoring the phase. */
export const multiplyPauli = (a: string, b: string) => [...a].map((x, i) => {
  const y = b[i];
  if (x === 'I') return y;
  if (y === 'I') return x;
  return x === y ? 'I' : 'XYZ'.replace(x, '').replace(y, '');
}).join('');
/** All 2^r products of the generators, ignoring phases (the stabilizer group when the generators are independent). */
export function groupOf(gens: readonly string[]): string[] {
  let group = ['I'.repeat(gens[0]?.length ?? 0)];
  for (const g of gens) group = [...group, ...group.map(h => multiplyPauli(h, g))];
  return group;
}

/** Overlap <s|P|s> for a Pauli string P. */
export const expectation = (s: State, pauli: string): C => inner(s, applyPauli(s, pauli));

/** Common +1 projection of the generators, applied one factor (I+g)/2 at a time. */
export function project(s: State, gens: readonly string[]): State {
  let v = s;
  for (const g of gens) { const w = applyPauli(v, g); v = v.map((a, i) => scale(add(a, w[i]), 0.5)); }
  return v;
}

/** Orthonormal logical basis: |0_L> = normalized projection of |0...0> (it is the +1 state of the
 * all-Z logical operator), |1_L> = logicalX |0_L>. Requires a nonzero projection. */
export function codeBasis(gens: readonly string[], logicalX: string): [State, State] {
  const n = logicalX.length;
  const zero = normalize(project(basis(n, 0), gens));
  return [zero, applyPauli(zero, logicalX)];
}

/** Read "IXYZ" text of exactly n letters. */
export function parsePauliString(text: string, n: number): string {
  const s = String(text).trim().toUpperCase();
  if (!new RegExp('^[IXYZ]{' + n + '}$').test(s))
    throw new InputError('Enter exactly ' + n + ' letters from I, X, Y, Z (one per qubit, q0 first).');
  return s;
}

export type LogicalClass = 'stabilizer' | 'X' | 'Y' | 'Z' | 'detectable';
/** Class of a residual Pauli R: in the stabilizer group, a nontrivial logical Pauli (by its commutation with the
 * logical operators), or still detectable. */
export function logicalClass(r: string, gens: readonly string[], logicalX: string, logicalZ: string): LogicalClass {
  if (gens.some(g => anticommute(g, r))) return 'detectable';
  if (groupOf(gens).includes(r)) return 'stabilizer';
  const hasX = anticommute(r, logicalZ), hasZ = anticommute(r, logicalX);
  return hasX && hasZ ? 'Y' : hasX ? 'X' : 'Z';
}
export const classText = (k: LogicalClass) =>
  k === 'stabilizer' ? 'Nothing: the leftover is a stabilizer (harmless up to a global phase)'
    : k === 'detectable' ? 'A leftover that the checks would still flag'
      : 'Logical ' + k + ': the encoded qubit is damaged and no check can see it';

/** "(a)|0> + (b)|1>" text of a one-qubit amplitude pair, six decimals. */
export function qubitText(a: C, b: C): string {
  const part = (z: C) => {
    const re = Math.abs(z.re) > tolerance ? z.re.toFixed(6) : '', im = Math.abs(z.im) > tolerance ? (re && z.im > 0 ? '+' : '') + z.im.toFixed(6) + 'i' : '';
    return '(' + (re + im || '0') + ')';
  };
  return '≈ ' + part(a) + '|0⟩ + ' + part(b) + '|1⟩';
}

// ---------- The five-qubit code ----------
export const n5 = 5;
export const generators = ['XZZXI', 'IXZZX', 'XIXZZ', 'ZXIXZ'] as const;
export const logicalX = 'XXXXX';
export const logicalZ = 'ZZZZZ';
export const codewords = codeBasis(generators, logicalX);

/** Single-qubit Paulis and the identity, as strings. */
export const singles5: string[] = ['IIIII', ...[0, 1, 2, 3, 4].flatMap(q => ['X', 'Y', 'Z'].map(p => 'IIIII'.slice(0, q) + p + 'IIIII'.slice(q + 1)))];
const syndromeOf = (e: string) => generators.map(g => (anticommute(g, e) ? '1' : '0')).join('');
/** One-error decoder: syndrome -> the single-qubit Pauli (or identity) that has it. */
export const decoder5 = new Map<string, string>(singles5.map(e => [syndromeOf(e), e]));

const wireText = (e: string) => weight(e) === 0 ? 'none' : [...e].flatMap((p, q) => p === 'I' ? [] : [p + ' on q' + q]).join(', ');

export function fiveQubit(start: Start, errorText: string) {
  if (!starts.includes(start)) throw new InputError('Choose a listed input state.');
  const error = parsePauliString(errorText, n5);
  const input = initialState(start);
  const encoded = codewords[0].map((z, i) => add(mul(input[0], z), mul(input[1], codewords[1][i])));
  const damaged = applyPauli(encoded, error);
  // Every Pauli error leaves the state in a joint eigenstate of the checks, so each check has a definite value.
  const eigenvalues = generators.map(g => {
    const z = expectation(damaged, g), sign = z.re < 0 ? -1 : 1;
    if (Math.abs(z.re - sign) > tolerance || Math.abs(z.im) > tolerance) throw new Error('Expected a definite check outcome.');
    return sign;
  });
  const syndrome = eigenvalues.map(v => (v === 1 ? '0' : '1')).join('');
  const correction = decoder5.get(syndrome)!;
  const corrected = applyPauli(damaged, correction);
  const output: [C, C] = [inner(codewords[0], corrected), inner(codewords[1], corrected)];
  const leftover = multiplyPauli(error, correction);
  const kind = logicalClass(leftover, generators, logicalX, logicalZ);
  const fidelity = abs2(add(mul({ re: input[0].re, im: -input[0].im }, output[0]), mul({ re: input[1].re, im: -input[1].im }, output[1])));
  return { input, error, syndrome, correction, leftover, kind, output, fidelity, distinct: decoder5.size };
}

export const mathLab: MathLab = {
  controls: [
    { key: 'start', label: 'Logical input state', initial: 'biased', options: [
      { value: '0', label: '|0⟩' }, { value: '1', label: '|1⟩' },
      { value: 'plus', label: '|+⟩ = (|0⟩ + |1⟩)/√2' },
      { value: 'minus', label: '|−⟩ = (|0⟩ − |1⟩)/√2' },
      { value: 'plus-i', label: '(|0⟩ + i|1⟩)/√2' },
      { value: 'biased', label: '(3|0⟩ + 4i|1⟩)/5' },
    ] },
    { key: 'error', label: 'Pauli error on q0 to q4', initial: 'XIZII', hint: 'Five letters from I, X, Y, Z, one per qubit. XIZII means X on q0 and Z on q2. Try IIIXI or IYIII (one error) and then XIZII (two).' },
  ],
  run: ({ start, error }) => {
    const r = fiveQubit(start as Start, error);
    return [
      { label: 'Starting logical qubit', value: qubitText(r.input[0], r.input[1]) },
      { label: 'Error you applied', value: r.error + ' (' + wireText(r.error) + '), weight ' + weight(r.error) },
      { label: 'Check strings, in order', value: generators.join(', ') },
      { label: 'Ideal syndrome (0 = +1, 1 = −1)', value: r.syndrome },
      { label: 'Single-qubit error with this syndrome', value: r.correction === singles5[0] ? 'None (syndrome 0000)' : r.correction + ' (' + wireText(r.correction) + ')' },
      { label: 'Correction applied', value: r.correction === singles5[0] ? 'None' : wireText(r.correction) },
      { label: 'Left after correction (error times correction)', value: r.leftover + ': ' + classText(r.kind) },
      { label: 'Decoded logical qubit', value: qubitText(r.output[0], r.output[1]) },
      { label: 'Squared fidelity with the starting qubit', value: '≈ ' + r.fidelity.toFixed(6) + ' (a logical Pauli can leave a special input unchanged, so also read the line above)' },
      { label: 'Syndromes used by the identity and the 15 single-qubit Paulis', value: r.distinct + ' of 16' },
      { label: 'Numerical precision', value: 'Six decimals shown. The check test uses absolute tolerance 10⁻¹⁰.' },
    ];
  },
};

const choices = ['No error is seen (syndrome 0000)', 'Both errors are fixed', 'An error is seen, but the fix leaves a logical error'] as const;
const first = fiveQubit('biased', 'XIZII');
export const guess = makeGuess({
  question: 'Apply X on q0 and Z on q2 together (error XIZII). What does the five-qubit decoder do?',
  choices,
  answer: first.syndrome === '0000' ? 0 : first.kind === 'stabilizer' ? 1 : 2,
  why: 'Run the lab with XIZII. Its syndrome equals that of one single-qubit error, so the decoder applies that one fix. The leftover is a logical operator, not a stabilizer. A distance-3 code promises one error only.',
});
