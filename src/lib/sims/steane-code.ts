// Steane code [[7,1,3]]: the Hamming code used once for X checks and once for Z checks.
// Qubits q0..q6 are the positions 1..7 of the classical Hamming code (position p is qubit q(p-1)).
import { makeGuess } from '../guess.ts';
import { abs2, add, mul, inner, type State, type C } from '../quantum.ts';
import { initialState, starts, type Start } from './error-correction.ts';
import { InputError, type MathLab } from './math-lab.ts';
import {
  applyPauli, codeBasis, expectation, groupOf, logicalClass, classText, multiplyPauli, parsePauliString, qubitText, weight,
} from './five-qubit-code.ts';

export const n7 = 7;
/** Hamming parity checks 1, 2, 4: positions {1,3,5,7}, {2,3,6,7}, {4,5,6,7}. */
export const hammingRows = ['1010101', '0110011', '0001111'] as const;
const toPauli = (row: string, letter: 'X' | 'Z') => [...row].map(b => (b === '1' ? letter : 'I')).join('');
export const zChecks = hammingRows.map(r => toPauli(r, 'Z'));
export const xChecks = hammingRows.map(r => toPauli(r, 'X'));
export const generators = [...zChecks, ...xChecks];
export const logicalX = 'XXXXXXX';
export const logicalZ = 'ZZZZZZZ';
export const codewords = codeBasis(generators, logicalX);

/** Position (1 to 7) named by three check results (check 1, check 2, check 4), or 0 when all pass. */
export const positionOf = (bits: string) => (bits[0] === '1' ? 1 : 0) + (bits[1] === '1' ? 2 : 0) + (bits[2] === '1' ? 4 : 0);
const failing = (bits: string) => [1, 2, 4].filter((_, i) => bits[i] === '1');

function checkBits(s: State, checks: string[]) {
  return checks.map(g => {
    const z = expectation(s, g), sign = z.re < 0 ? -1 : 1;
    if (Math.abs(z.re - sign) > 1e-10 || Math.abs(z.im) > 1e-10) throw new Error('Expected a definite check outcome.');
    return sign === 1 ? '0' : '1';
  }).join('');
}
const wireText = (e: string) => weight(e) === 0 ? 'none' : [...e].flatMap((p, q) => p === 'I' ? [] : [p + ' on position ' + (q + 1)]).join(', ');

export function steane(start: Start, errorText: string) {
  if (!starts.includes(start)) throw new InputError('Choose a listed input state.');
  const error = parsePauliString(errorText, n7);
  const input = initialState(start);
  const encoded = codewords[0].map((z, i) => add(mul(input[0], z), mul(input[1], codewords[1][i])));
  const damaged = applyPauli(encoded, error);
  const zBits = checkBits(damaged, zChecks);   // flagged by X or Y parts
  const xBits = checkBits(damaged, xChecks);   // flagged by Z or Y parts
  const pX = positionOf(zBits), pZ = positionOf(xBits);
  const correction = [...'IIIIIII'].map((_, q) => {
    const x = pX === q + 1, z = pZ === q + 1;
    return x && z ? 'Y' : x ? 'X' : z ? 'Z' : 'I';
  }).join('');
  const corrected = applyPauli(damaged, correction);
  const output: [C, C] = [inner(codewords[0], corrected), inner(codewords[1], corrected)];
  const leftover = multiplyPauli(error, correction);
  const kind = logicalClass(leftover, generators, logicalX, logicalZ);
  const conj = (z: C): C => ({ re: z.re, im: -z.im });
  const fidelity = abs2(add(mul(conj(input[0]), output[0]), mul(conj(input[1]), output[1])));
  const xPart = [...error].flatMap((p, q) => (p === 'X' || p === 'Y' ? [q + 1] : []));
  const zPart = [...error].flatMap((p, q) => (p === 'Z' || p === 'Y' ? [q + 1] : []));
  return { input, error, xPart, zPart, zBits, xBits, pX, pZ, correction, leftover, kind, output, fidelity };
}

const list = (a: number[]) => (a.length ? (a.length > 1 ? 'positions ' : 'position ') + a.join(', ') : 'none');
const flips = (bits: string, p: number) => p === 0 ? 'no check fails: no error seen' : 'check' + (failing(bits).length > 1 ? 's ' : ' ') + failing(bits).join(' and ') + ' fail, so position ' + failing(bits).join(' + ') + ' = ' + p;

export const mathLab: MathLab = {
  controls: [
    { key: 'start', label: 'Logical input state', initial: 'biased', options: [
      { value: '0', label: '|0⟩' }, { value: '1', label: '|1⟩' },
      { value: 'plus', label: '|+⟩ = (|0⟩ + |1⟩)/√2' },
      { value: 'minus', label: '|−⟩ = (|0⟩ − |1⟩)/√2' },
      { value: 'plus-i', label: '(|0⟩ + i|1⟩)/√2' },
      { value: 'biased', label: '(3|0⟩ + 4i|1⟩)/5' },
    ] },
    { key: 'error', label: 'Pauli error on positions 1 to 7', initial: 'XIIZIII', hint: 'Seven letters from I, X, Y, Z, left to right for positions 1 to 7. XIIZIII means X on position 1 and Z on position 4. Then try XXIIIII (two X errors).' },
  ],
  run: ({ start, error }) => {
    const r = steane(start as Start, error);
    return [
      { label: 'Starting logical qubit', value: qubitText(r.input[0], r.input[1]) },
      { label: 'Error you applied', value: r.error + ': X part on ' + list(r.xPart) + '; Z part on ' + list(r.zPart) + ' (Y is both)' },
      { label: 'Z-type checks, flag the X part (checks 1, 2, 4)', value: zChecks.join(', ') },
      { label: 'Z-type check result (0 = pass, 1 = fail)', value: r.zBits + ': ' + flips(r.zBits, r.pX) },
      { label: 'X-type checks, flag the Z part (checks 1, 2, 4)', value: xChecks.join(', ') },
      { label: 'X-type check result (0 = pass, 1 = fail)', value: r.xBits + ': ' + flips(r.xBits, r.pZ) },
      { label: 'Correction applied', value: weight(r.correction) === 0 ? 'None' : r.correction + ' (' + wireText(r.correction) + ')' },
      { label: 'Left after correction (error times correction)', value: r.leftover + ': ' + classText(r.kind) },
      { label: 'Decoded logical qubit', value: qubitText(r.output[0], r.output[1]) },
      { label: 'Squared fidelity with the starting qubit', value: '≈ ' + r.fidelity.toFixed(6) },
      { label: 'Numerical precision', value: 'Six decimals shown. The check test uses absolute tolerance 10⁻¹⁰.' },
    ];
  },
};

const choices = ['No: two errors are more than a distance-3 code can fix', 'Only the X error is fixed', 'Yes: both are fixed'] as const;
const first = steane('biased', 'XIIZIII');
export const guess = makeGuess({
  question: 'Apply X on position 1 and Z on position 4 of the Steane code at the same time. Does the decoder repair the encoded qubit?',
  choices,
  answer: first.kind === 'stabilizer' ? 2 : 0,
  why: 'Run the lab with XIIZIII. The Z-type checks see only the X error and the X-type checks see only the Z error, so each is decoded on its own. Two X errors (XXIIIII) would fail.',
});
