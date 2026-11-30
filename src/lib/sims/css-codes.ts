// CSS codes from two binary linear codes. Exact arithmetic over the two-element field; no numerical tolerance.
// Convention: C1 = ker H1 gives the Z-type checks (they flag X errors); C2 = ker H2 gives the X-type checks
// (they flag Z errors). The pair is valid when every row of H2 lies in C1, that is H1 times H2-transpose = 0.
import { makeGuess } from '../guess.ts';
import { InputError, type MathLab } from './math-lab.ts';

export type CssPair = { id: string; label: string; n: number; h1: string[]; h2: string[]; c1: string; c2: string };

const hamming7 = ['1010101', '0110011', '0001111'];
const bitRow = (j: number, n: number) => Array.from({ length: n }, (_, i) => ((i + 1) >> j) & 1).join('');
const pairRow = (a: number, b: number, n: number) => Array.from({ length: n }, (_, i) => (((i + 1) >> a) & 1) & (((i + 1) >> b) & 1)).join('');
const hamming15 = [0, 1, 2, 3].map(j => bitRow(j, 15));
const rm15z = [...hamming15, ...[[0, 1], [0, 2], [0, 3], [1, 2], [1, 3], [2, 3]].map(([a, b]) => pairRow(a, b, 15))];

export const pairs: CssPair[] = [
  { id: 'steane', label: 'Hamming [7,4,3] for both (Steane code)', n: 7, h1: hamming7, h2: hamming7, c1: 'Hamming [7,4,3]', c2: 'Hamming [7,4,3]' },
  { id: 'hamming15', label: 'Hamming [15,11,3] for both', n: 15, h1: hamming15, h2: hamming15, c1: 'Hamming [15,11,3]', c2: 'Hamming [15,11,3]' },
  { id: 'rm15', label: 'Reed-Muller pair on 15 bits', n: 15, h1: rm15z, h2: hamming15, c1: 'punctured Reed-Muller [15,5,7]', c2: 'Hamming [15,11,3]' },
  { id: 'shor', label: 'Shor code: block repetition and block parity', n: 9, h1: ['110000000', '011000000', '000110000', '000011000', '000000110', '000000011'], h2: ['111111000', '000111111'], c1: 'three blocks of repetition [9,3,3]', c2: 'block-parity [9,7,2]' },
  { id: 'four-two-two', label: 'Even-weight [4,3,2] for both', n: 4, h1: ['1111'], h2: ['1111'], c1: 'even-weight [4,3,2]', c2: 'even-weight [4,3,2]' },
  { id: 'bit-flip', label: '3-bit repetition and all words', n: 3, h1: ['110', '011'], h2: [], c1: 'repetition [3,1,3]', c2: 'all words [3,3,1]' },
  { id: 'rep-both', label: '3-bit repetition code for both', n: 3, h1: ['110', '011'], h2: ['110', '011'], c1: 'repetition [3,1,3]', c2: 'repetition [3,1,3]' },
];

const bits = (s: string) => parseInt(s, 2);
const popcount = (x: number) => { let k = 0; for (; x; x &= x - 1) k++; return k; };
const toPauli = (row: string, letter: string) => [...row].map(b => (b === '1' ? letter : 'I')).join('');

/** Rank over the two-element field. */
export function rank(rows: string[]): number {
  const basis: number[] = [];
  for (const r of rows) {
    let v = bits(r);
    for (const b of basis) v = Math.min(v, v ^ b);
    if (v) basis.push(v);
  }
  return basis.length;
}
/** All words w of length n with H w = 0 (the code with parity-check rows h). */
function kernel(h: string[], n: number): number[] {
  const rows = h.map(bits), out: number[] = [];
  for (let w = 0; w < 1 << n; w++) if (rows.every(r => popcount(r & w) % 2 === 0)) out.push(w);
  return out;
}
/** All words of the span of the rows. */
function span(h: string[]): Set<number> {
  let words = [0];
  for (const r of h) words = [...words, ...words.map(w => w ^ bits(r))];
  return new Set(words);
}
const minWeight = (words: number[]) => Math.min(...words.filter(w => w !== 0).map(popcount));

const findPair = (id: string) => {
  const p = pairs.find(x => x.id === id);
  if (!p) throw new InputError('Choose a listed pair of codes.');
  return p;
};
/** Stabilizer generators of a pair as Pauli strings (Z-type from H1, X-type from H2), without any enumeration. */
export function checkStrings(id: string) {
  const p = findPair(id);
  return { zChecks: p.h1.map(r => toPauli(r, 'Z')), xChecks: p.h2.map(r => toPauli(r, 'X')) };
}

export function cssCode(id: string) {
  const p = findPair(id);
  const { n, h1, h2 } = p;
  const rank1 = rank(h1), rank2 = rank(h2);
  const k1 = n - rank1, k2 = n - rank2;
  const clash = h1.flatMap(a => h2.map(b => [a, b] as const)).find(([a, b]) => popcount(bits(a) & bits(b)) % 2 === 1);
  const valid = !clash;
  const k = n - rank1 - rank2;
  const c1 = kernel(h1, n), c2 = kernel(h2, n);
  const d1 = minWeight(c1), d2 = minWeight(c2);
  let distance: number | null = null;
  if (valid && k > 0) {
    const dualC2 = span(h2), dualC1 = span(h1);
    distance = Math.min(minWeight(c1.filter(w => !dualC2.has(w))), minWeight(c2.filter(w => !dualC1.has(w))));
  }
  return {
    pair: p, rank1, rank2, k1, k2, k, valid, d1, d2, distance,
    zChecks: h1.map(r => toPauli(r, 'Z')), xChecks: h2.map(r => toPauli(r, 'X')),
    clash: clash ? { z: toPauli(clash[0], 'Z'), x: toPauli(clash[1], 'X') } : null,
  };
}

export const mathLab: MathLab = {
  controls: [{ key: 'pair', label: 'Pair of classical codes (C1 for Z checks, C2 for X checks)', initial: 'steane', options: pairs.map(p => ({ value: p.id, label: p.label })) }],
  run: ({ pair }) => {
    const r = cssCode(pair);
    const list = (a: string[]) => (a.length ? a.join(', ') : 'none');
    const rows = [
      { label: 'Codes', value: 'C1 = ' + r.pair.c1 + ', C2 = ' + r.pair.c2 + ', on n = ' + r.pair.n + ' bits' },
      { label: 'Z-type checks from the parity checks of C1 (flag X errors)', value: list(r.zChecks) },
      { label: 'X-type checks from the parity checks of C2 (flag Z errors)', value: list(r.xChecks) },
      { label: 'Does every Z-type check commute with every X-type check? (C2 dual inside C1)', value: r.valid ? 'Yes' : 'No: ' + r.clash!.z + ' and ' + r.clash!.x + ' overlap on an odd number of qubits, so they anticommute' },
      { label: 'Logical qubits k = k1 + k2 − n', value: r.k1 + ' + ' + r.k2 + ' − ' + r.pair.n + ' = ' + String(r.k).replace('-', '−') + (r.valid ? '' : ' (no code: the checks do not commute)') },
      { label: 'Classical minimum distances d1 of C1 and d2 of C2', value: 'd1 = ' + r.d1 + ', d2 = ' + r.d2 },
    ];
    if (r.valid && r.k > 0) {
      const lower = Math.min(r.d1, r.d2);
      rows.push(
        { label: 'Code parameters [[n, k, d]]', value: '[[' + r.pair.n + ', ' + r.k + ', ' + r.distance + ']]' },
        { label: 'Distance compared with the guarantee d ≥ min(d1, d2)', value: 'min(d1, d2) = ' + lower + ', true distance ' + r.distance + (r.distance! > lower ? ' (higher: some low-weight errors are stabilizers)' : ' (equal)') },
        { label: 'Fixes every single-qubit Pauli error (distance at least 3)?', value: r.distance! >= 3 ? 'Yes' : 'No' },
        { label: 'Guaranteed by classical decoding of C1 and C2 alone', value: 'any X part of weight up to ' + Math.floor((r.d1 - 1) / 2) + ' with any Z part of weight up to ' + Math.floor((r.d2 - 1) / 2) },
      );
    } else if (r.valid) {
      rows.push({ label: 'Code parameters [[n, k, d]]', value: 'No logical qubit (k = ' + String(r.k).replace('-', '−') + ')' });
    }
    rows.push({ label: 'Precision', value: 'Exact integer arithmetic modulo 2. No numerical tolerance.' });
    return rows;
  },
};

const choices = ['A [[3,1,3]] code that fixes any single-qubit error', 'Not a code: some Z-type and X-type checks anticommute', 'A valid code that stores no qubit'] as const;
const first = cssCode('rep-both');
export const guess = makeGuess({
  question: 'Use the 3-bit repetition code for the bit-flip checks and the same code for the phase-flip checks. What do you get?',
  choices,
  answer: !first.valid ? 1 : first.k > 0 ? 0 : 2,
  why: 'Choose "3-bit repetition code for both" in the lab. The Z-type check ZZI and the X-type check IXX overlap on one qubit, so they anticommute. The two classical codes are not compatible.',
});
