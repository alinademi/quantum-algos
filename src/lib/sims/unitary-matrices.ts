import { makeGuess } from '../guess.ts';
// Check a rational complex matrix exactly using a Gaussian integer numerator A.
import { defaults, runMathLab, InputError, type MathLab } from './math-lab.ts';
import { type G, type GMatrix, adjoint, multiply, g, formatG, formatGOver, formatMatrix, parseGaussianMatrix } from './conjugate-transpose.ts';

import { gcd } from './modular-arithmetic.ts';

export function unitaryStudy(a: GMatrix, d: bigint, x: GMatrix, y: GMatrix) {
  if (d <= 0n) throw new InputError('The common denominator must be a positive whole number.');
  const n = a.length;
  if (!n || a.some(row => row.length !== n)) throw new InputError('Matrix U must be square.');
  if (x.length !== n || y.length !== n || [...x, ...y].some(row => row.length !== 1))
    throw new InputError('Enter each vector as a column with the same number of rows as U.');
  const dagger = adjoint(a), gram = multiply(dagger, a), d2 = d * d;
  const unitary = gram.every((row, i) => row.every((z, j) => z.re === (i === j ? d2 : 0n) && z.im === 0n));
  const ax = multiply(a, x), ay = multiply(a, y), restored = multiply(dagger, ax);
  const inner = (u: GMatrix, v: GMatrix): G => multiply(adjoint(u), v)[0][0];
  return {
    gram, d2, unitary, ax, ay, restored,
    initialNorm2: inner(x, x).re, outputNorm2Num: inner(ax, ax).re,
    initialInner: inner(x, y), outputInnerNum: inner(ax, ay),
  };
}

const matrixOver = (m: GMatrix, d: bigint) => {
  const divisor = m.flat().reduce((a, z) => gcd(gcd(a, z.re), z.im), d);
  const reduced = m.map(row => row.map(z => g(z.re / divisor, z.im / divisor)));
  const den = d / divisor;
  return den === 1n ? formatMatrix(reduced) : '(' + formatMatrix(reduced) + ') / ' + den;
};
const complexOver = formatGOver;

export const mathLab: MathLab = {
  controls: [
    { key: 'a', label: 'Numerator matrix A', initial: '3 -4; 4 3', hint: 'Square matrix, up to three rows. Space between entries, semicolon between rows. Use complex integers such as i or 2-i.' },
    { key: 'd', label: 'Denominator d (U = A/d)', initial: '5', hint: 'A positive whole number up to 1000.' },
    { key: 'x', label: 'Vector x (column)', initial: '3; 4', hint: 'Semicolons between entries. Same number of rows as U.' },
    { key: 'y', label: 'Vector y (column)', initial: '1; 0', hint: 'A second complex integer column of the same size.' },
  ],
  run: ({ a, d, x, y }) => {
    if (!/^\d{1,4}$/.test(d.trim()) || BigInt(d) < 1n || BigInt(d) > 1000n)
      throw new InputError('Enter a whole denominator from 1 to 1000.');
    const A = parseGaussianMatrix(a, "Numerator matrix A"), X = parseGaussianMatrix(x, "Vector x"), Y = parseGaussianMatrix(y, "Vector y"), D = BigInt(d);
    const s = unitaryStudy(A, D, X, Y);
    return [
      { label: 'U = A/d', value: matrixOver(A, D) },
      { label: 'U†U', value: matrixOver(s.gram, s.d2) },
      { label: 'Unitary?', value: s.unitary ? 'Yes: U†U is the identity.' : 'No: U†U is not the identity.' },
      { label: 'Ux', value: matrixOver(s.ax, D) },
      { label: 'U†Ux', value: matrixOver(s.restored, s.d2) },
      { label: 'Squared length of x', value: String(s.initialNorm2) },
      { label: 'Squared length after U', value: complexOver(g(s.outputNorm2Num), s.d2) },
      { label: 'Inner product ⟨x|y⟩', value: formatG(s.initialInner) },
      { label: 'Inner product ⟨Ux|Uy⟩', value: complexOver(s.outputInnerNum, s.d2) },
      { label: 'Arithmetic', value: 'Exact integer and rational arithmetic.' },
    ];
  },
};

const guessValue = runMathLab(mathLab, defaults(mathLab)).find(row => row.label === "Squared length after U")?.value;
const guessChoices = ["625", "25", "5"] as const;
export const guess = makeGuess({
  question: "Starting with x = (3, 4)ᵀ, what is the squared length after applying U = A/5?",
  choices: guessChoices,
  answer: guessChoices.findIndex(choice => choice === guessValue),
  why: "The starting U is unitary: dividing A by 5 removes its stretching, so the squared length stays 3² + 4² = 25.",
});
