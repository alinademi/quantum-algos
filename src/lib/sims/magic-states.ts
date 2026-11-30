// Magic-state distillation with the 15-to-1 protocol of Bravyi and Kitaev (2005, Sec. VI) and gate injection.
// State distilled: |T> = (|0> + e^(i pi/4)|1>)/sqrt2, Bloch vector (1,1,0)/sqrt2, the "H-type" state in Bravyi and Kitaev's
// names (the same state as in the magic lesson). Input model: each copy is wrong by a Z error with chance eps, independently,
// that is rho = (1-eps)|T><T| + eps Z|T><T|Z. Clifford operations and measurements are perfect.
//
// One round, in error-pattern language. A pattern u in F2^15 marks the copies hit by Z. The protocol measures the four
// X-type checks (rows of the 4 x 15 Hamming matrix H, column p = binary p) and accepts when they all pass, that is
// H u = 0, so u is a Hamming word. The output is then wrong exactly when u has odd weight: even-weight Hamming words
// are Z-stabilizers of the [[15,1,3]] Reed-Muller code, odd-weight ones are logical Z.
import { makeGuess } from '../guess.ts';
import { InputError, type MathLab } from './math-lab.ts';

const popcount = (x: number) => { let k = 0; for (; x; x &= x - 1) k++; return k; };
const hammingRows = [0, 1, 2, 3].map(j => { let r = 0; for (let p = 1; p <= 15; p++) if ((p >> j) & 1) r |= 1 << (p - 1); return r; });

/** evenWords[w], oddWords[w]: number of Hamming words (H u = 0) of weight w that are even / odd. */
export const evenWords: number[] = Array(16).fill(0), oddWords: number[] = Array(16).fill(0);
for (let u = 0; u < 1 << 15; u++) {
  if (hammingRows.some(r => popcount(r & u) % 2 === 1)) continue;
  const w = popcount(u);
  if (w % 2 === 0) evenWords[w]++; else oddWords[w]++;
}
const weightSum = (counts: number[], e: number) => counts.reduce((t, n, w) => t + n * e ** w * (1 - e) ** (15 - w), 0);

/** Chance that one 15-to-1 attempt passes all four checks. */
export const acceptChance = (e: number) => weightSum(evenWords, e) + weightSum(oddWords, e);
/** Error chance of the output, given that the attempt passed. */
export const outputError = (e: number) => weightSum(oddWords, e) / acceptChance(e);

/** The error chance at which one round leaves the error unchanged (bisection; below it rounds help, above it they hurt). */
export function fixedPoint(): number {
  let lo = 0.01, hi = 0.3;
  for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (outputError(m) < m) lo = m; else hi = m; }
  return (lo + hi) / 2;
}

/** Bloch vector length sum |x|+|y|+|z| of rho. The state is inside the stabilizer octahedron when this is at most 1. */
export const bloch1Norm = (e: number) => Math.SQRT2 * (1 - 2 * e);
/** Squared overlap of T|psi> with its Z-flipped copy, for psi = a|0> + b|1>: (|a|^2 - |b|^2)^2. */
export const flipOverlap = (a2: number, b2: number) => (a2 - b2) ** 2;

/** After r rounds from error e: the error chance and the expected number of raw copies per output (failed attempts discarded). */
export function rounds(e: number, r: number) {
  let err = e, cost = 1, lastAccept: number | null = null;
  for (let i = 0; i < r; i++) {
    const ps = acceptChance(err);
    cost *= 15 / ps;
    err = outputError(err);
    lastAccept = ps;
  }
  return { err, cost, lastAccept };
}

const errs = ['0.001', '0.01', '0.05', '0.1', '0.14', '0.145', '0.2'];
const roundOpts = [0, 1, 2, 3];
const sup = (n: number) => String(n).replace('-', '⁻').replace(/\d/g, d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[Number(d)]);
const sci = (x: number) => {
  if (x === 0) return '0';
  if (x >= 1e-3) return String(Number(x.toPrecision(4)));
  const [m, ex] = x.toExponential(3).split('e');
  return Number(m).toFixed(3) + ' × 10' + sup(Number(ex));
};
const bigText = (x: number) => (x < 1e6 ? String(Number(x.toPrecision(4))) : x.toExponential(3).replace('e+', ' × 10^'));

export function distill(eText: string, r: number) {
  if (!errs.includes(eText)) throw new InputError('Choose a listed error chance.');
  if (!roundOpts.includes(r)) throw new InputError('Choose a listed number of rounds.');
  const e = Number(eText), res = rounds(e, r), prev = r > 0 ? rounds(e, r - 1).err : null;
  const flip = flipOverlap(9 / 25, 16 / 25);
  return { e, r, ...res, prev, star: fixedPoint(), oct0: bloch1Norm(e), octR: bloch1Norm(res.err), infidelity: res.err * (1 - flip), flip };
}

export const mathLab: MathLab = {
  controls: [
    { key: 'error', label: 'Chance ε that each input T state has a Z error', initial: '0.01', options: errs.map(v => ({ value: v, label: v })) },
    { key: 'rounds', label: 'Rounds of 15-to-1 distillation', initial: '2', options: roundOpts.map(v => ({ value: String(v), label: String(v) })) },
  ],
  run: ({ error, rounds: rr }) => {
    const r = distill(error, Number(rr));
    const free = (n: number) => (n <= 1 ? 'inside the octahedron (a mixture of stabilizer states, no magic)' : 'outside the octahedron (it has magic)');
    const trend = r.prev === null ? 'round 0 is the raw input' : r.err < r.prev ? 'lower than after round ' + (r.r - 1) + ' (' + sci(r.prev) + ')' : 'higher than after round ' + (r.r - 1) + ' (' + sci(r.prev) + ')';
    return [
      { label: 'Input and model', value: 'T state (|0⟩ + e^(iπ/4)|1⟩)/√2, each copy hit by Z with chance ε, independently. Perfect Clifford gates and checks.' },
      { label: 'Raw input: Bloch sum |x| + |y| + |z| (stabilizer octahedron: at most 1)', value: sci(r.oct0) + ', so the raw state is ' + free(r.oct0) },
      { label: 'Error chance after the chosen rounds', value: sci(r.err) + ', ' + trend },
      { label: 'Chance that the last round passes its checks', value: r.lastAccept === null ? 'No rounds yet' : sci(r.lastAccept) },
      { label: 'Expected raw T states used per output (failed attempts discarded)', value: bigText(r.cost) + ' (at least 15^' + r.r + ' = ' + 15 ** r.r + ')' },
      { label: 'Leading-order estimate for one round: 35 ε³', value: sci(35 * r.e ** 3) + ' (exact one-round output: ' + sci(outputError(r.e)) + ')' },
      { label: 'Break-even error of one round (output error = input error)', value: '≈ ' + sci(r.star) + '. Below it rounds help. Above it they hurt.' },
      { label: 'Used in a T gate by injection: Z error chance on the data qubit', value: sci(r.err) + ' (the error of the magic state is copied to the output)' },
      { label: 'Injected T on (3|0⟩ + 4i|1⟩)/5: infidelity 1 − F of the output (F = squared overlap with the ideal output)', value: sci(r.infidelity) + ' (a Z-flipped output keeps squared overlap ' + sci(r.flip) + ' with the ideal one)' },
      { label: 'Precision', value: 'Exact sums over the 2048 Hamming words, four significant digits. Break-even by bisection to 10⁻¹².' },
    ];
  },
};

const choices = ['About 0.07% (0.01 shared among 15 states)', 'About 0.003% (a few times 10⁻⁵)', 'About 0.5%'] as const;
const first = outputError(0.01);
export const guess = makeGuess({
  question: 'Each T state is wrong with chance 1% (ε = 0.01). One round of 15-to-1 distillation passes its checks. How likely is the output to be wrong?',
  choices,
  answer: first > 1e-5 && first < 1e-4 ? 1 : first > 5e-4 && first < 9e-4 ? 0 : 2,
  why: 'Run the lab with ε = 0.01 and 1 round. The checks reject patterns of one or two errors. The smallest passing error pattern has 3 errors, and there are 35 of them, so the output error is about 35 ε³, not ε divided by 15.',
});
