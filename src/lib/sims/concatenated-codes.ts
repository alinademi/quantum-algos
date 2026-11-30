// The Steane code concatenated with itself, under independent bit flips (X errors only) with perfect checks
// and level-by-level decoding. Everything is exact: no sampling and no fitted numbers.
//
// One block: the Z-type checks are the Hamming parity checks, so a bit-flip pattern e on seven qubits has the
// three-bit syndrome H e. The decoder flips the position named by the syndrome (none if it is 000). What is left is a
// Hamming word. The logical bit flips exactly when that word has odd weight (the even-weight Hamming words are
// the stabilizer part, the odd-weight ones carry the logical X). Level k replaces each qubit of a level-(k-1)
// block's seven qubits by a level-(k-1) logical qubit, and the failure chance of a block becomes the flip chance
// of a qubit one level up.
import { makeGuess } from '../guess.ts';
import { InputError, type MathLab } from './math-lab.ts';

const hamming = [0b1010101, 0b0110011, 0b0001111]; // position 1 is the leftmost bit (q0), as in the steane-code lesson
const popcount = (x: number) => { let k = 0; for (; x; x &= x - 1) k++; return k; };
const syndrome = (e: number) => hamming.reduce((s, row, i) => s | (popcount(row & e) % 2) << i, 0);

/** The qubit whose bit flip has this syndrome: position p (1 to 7) is named by the binary number p. */
const positionBit = (s: number) => (s === 0 ? 0 : 1 << (7 - s));
/** Does the one-block decoder leave a logical flip after the bit-flip pattern e (bit 6 is position 1)? */
export const blockFails = (e: number) => popcount(e ^ positionBit(syndrome(e))) % 2 === 1;

/** failCounts[w] = how many weight-w patterns on seven qubits defeat the decoder. */
export const failCounts: number[] = Array(8).fill(0);
for (let e = 0; e < 128; e++) if (blockFails(e)) failCounts[popcount(e)]++;

/** Level-1 logical flip chance for independent flips with chance p on each of the seven qubits. */
export const oneLevel = (p: number) => failCounts.reduce((t, n, w) => t + n * p ** w * (1 - p) ** (7 - w), 0);
/** Level-k logical flip chance: apply the one-level map k times. */
export function level(p: number, k: number): number {
  let x = p;
  for (let i = 0; i < k; i++) x = oneLevel(x);
  return x;
}
/** The unstable fixed point p* with oneLevel(p*) = p*, by bisection (oneLevel(p) < p just below it, > p just above it). */
export function fixedPoint(): number {
  let lo = 1e-3, hi = 0.3;
  for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (oneLevel(m) < m) lo = m; else hi = m; }
  return (lo + hi) / 2;
}
/** Smallest number of levels with logical flip chance at most target, or null if it is not reached within maxLevels. */
export function levelsFor(p: number, target: number, maxLevels = 12): number | null {
  let x = p;
  for (let k = 0; k <= maxLevels; k++) { if (x <= target) return k; x = oneLevel(x); }
  return null;
}
/** Smallest number of flips that defeats level-by-level decoding at level k: a block fails at two flips, so it takes
 * two failed sub-blocks at every level. */
export const minFailingFlips = (k: number) => (Math.min(...failCounts.flatMap((n, w) => (n > 0 ? [w] : []))) as number) ** k;

const ps = ['0.001', '0.01', '0.05', '0.06', '0.07', '0.1'];
const levelsOpt = [0, 1, 2, 3, 4];
const sup = (n: number) => String(n).replace('-', '⁻').replace(/\d/g, d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[Number(d)]);
/** Four significant digits; small numbers as a × 10^b. */
const sci = (x: number) => {
  if (x === 0) return '0';
  if (x >= 1e-3) return String(Number(x.toPrecision(4)));
  const [m, e] = x.toExponential(3).split('e');
  return Number(m).toFixed(3) + ' × 10' + sup(Number(e));
};
export const target = 1e-12;

export function concatenated(pText: string, levels: number) {
  if (!ps.includes(pText)) throw new InputError('Choose a listed flip chance.');
  if (!levelsOpt.includes(levels)) throw new InputError('Choose a listed number of levels.');
  const p = Number(pText), pk = level(p, levels), prev = levels > 0 ? level(p, levels - 1) : null;
  const star = fixedPoint(), need = levelsFor(p, target);
  return { p, levels, pk, prev, star, need, qubits: 7 ** levels, distance: 3 ** levels, minFlips: minFailingFlips(levels) };
}

export const mathLab: MathLab = {
  controls: [
    { key: 'p', label: 'Flip chance p on every physical qubit', initial: '0.01', options: ps.map(v => ({ value: v, label: v })) },
    { key: 'levels', label: 'Levels of concatenation k', initial: '2', options: levelsOpt.map(v => ({ value: String(v), label: String(v) })) },
  ],
  run: ({ p, levels }) => {
    const r = concatenated(p, Number(levels));
    const trend = r.prev === null ? 'level 0 is the bare qubit' : r.pk < r.prev ? 'lower than level ' + (r.levels - 1) + ' (' + sci(r.prev) + ')' : 'higher than level ' + (r.levels - 1) + ' (' + sci(r.prev) + ')';
    return [
      { label: 'Noise and decoder', value: 'Independent bit flips, chance p per qubit. Perfect checks. Each block decoded on its own, innermost level first.' },
      { label: 'Code at level k', value: '[[' + r.qubits + ', 1, ' + r.distance + ']] (Steane code inside Steane code, k times)' },
      { label: 'Logical flip chance at level k (exact)', value: sci(r.pk) + ', ' + trend },
      { label: 'Leading-order estimate 21 p²  (k = 1 only)', value: r.levels === 1 ? sci(21 * r.p ** 2) + ' (21 = the 21 pairs of flips that fool one block)' : 'shown for k = 1' },
      { label: 'Smallest flip pattern that defeats this decoder', value: r.minFlips + ' flips (the code distance is ' + r.distance + '; a better decoder could use it)' },
      { label: 'Fixed point p* (one level leaves p* unchanged)', value: '≈ ' + sci(r.star) + '. Below it, more levels help. Above it, they hurt.' },
      { label: 'Levels needed for logical flip chance at most 10⁻¹²', value: r.need === null ? 'None: p is not below the fixed point' : r.need + ' levels, ' + 7 ** r.need + ' qubits per logical qubit' },
      { label: 'Precision', value: 'Exact sums over all 128 flip patterns of one block, four significant digits shown. Fixed point by bisection to 10⁻¹².' },
    ];
  },
};

const choices = ['2 flips', '4 flips', '5 flips', '9 flips'] as const;
const want = minFailingFlips(2);
export const guess = makeGuess({
  question: 'Two levels of the Steane code give 49 qubits and distance 9. Decoding each block on its own, innermost first, what is the fewest bit flips that can leave a logical flip?',
  choices,
  answer: choices.indexOf((want + ' flips') as (typeof choices)[number]),
  why: 'Run the lab at k = 2. One block fails at 2 flips, and the outer block fails when 2 of its 7 inner blocks fail, so 2 × 2 = 4 flips are enough. Distance 9 means no pattern of 8 or fewer flips is a logical operator, but this decoder does not use all of that.',
});
