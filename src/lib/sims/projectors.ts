import { makeGuess } from '../guess.ts';
// Exact orthogonal projection on the complex line through a nonzero integer vector.
import { defaults, runMathLab, InputError, type MathLab } from './math-lab.ts';
import { type G, type GMatrix, g, adjoint, multiply, formatG, formatGOver, parseGaussianMatrix } from './conjugate-transpose.ts';

const equal = (a: GMatrix, b: GMatrix) => a.length === b.length && a.every((row, i) =>
  row.length === b[i].length && row.every((z, j) => z.re === b[i][j].re && z.im === b[i][j].im));
const scale = (a: GMatrix, d: bigint): GMatrix => a.map(row => row.map(z => g(z.re * d, z.im * d)));
const normSquared = (x: GMatrix): bigint => multiply(adjoint(x), x)[0][0].re;

export function projectorCheck(numerator: GMatrix, divisor: bigint) {
  if (!numerator.length || numerator.some(row => row.length !== numerator.length))
    throw new InputError('A projector is a square matrix.');
  if (divisor <= 0n) throw new InputError('Use a positive denominator.');
  const dagger = adjoint(numerator), squareNum = multiply(numerator, numerator);
  return { dagger, squareNum, hermitian: equal(dagger, numerator), idempotent: equal(squareNum, scale(numerator, divisor)) };
}

export function projectOnLine(v: GMatrix, x: GMatrix) {
  if (!v.length || v.length !== x.length || [...v, ...x].some(row => row.length !== 1))
    throw new InputError('Enter two columns of the same length.');
  const d = normSquared(v);
  if (d === 0n) throw new InputError('Use a nonzero direction vector to define a line.');
  const numerator = multiply(v, adjoint(v)), projected = multiply(numerator, x);
  const check = projectorCheck(numerator, d);
  const residual = scale(x, d).map((row, i) => [g(row[0].re - projected[i][0].re, row[0].im - projected[i][0].im)]);
  return {
    numerator, d, projected, residual, check,
    projectedTwice: multiply(numerator, projected),
    residualOverlap: multiply(adjoint(v), residual)[0][0],
    inputNorm2: normSquared(x), projectedNorm2Num: normSquared(projected), residualNorm2Num: normSquared(residual),
  };
}

const complexOver = formatGOver;

const matrixOver = (a: GMatrix, d: bigint) => a.map(row => '[' + row.map(z => complexOver(z, d)).join(', ') + ']').join(' ; ');

export const mathLab: MathLab = {
  controls: [
    { key: 'v', label: 'Direction v (column)', initial: '1; 1', hint: 'A nonzero column with up to three entries. Semicolon between entries. Use complex integers such as i or 2-i.' },
    { key: 'x', label: 'Input x (column)', initial: '3; 1', hint: 'Same number of entries as v.' },
  ],
  run: ({ v, x }) => {
    const s = projectOnLine(parseGaussianMatrix(v, "Direction v"), parseGaussianMatrix(x, "Input x"));
    return [
      { label: 'Projector P = |v⟩⟨v| / ⟨v|v⟩', value: matrixOver(s.numerator, s.d) },
      { label: 'P† = P?', value: s.check.hermitian ? 'Yes' : 'No' },
      { label: 'P² = P?', value: s.check.idempotent ? 'Yes' : 'No' },
      { label: 'Kept part Px', value: matrixOver(s.projected, s.d) },
      { label: 'Project again P(Px)', value: matrixOver(s.projectedTwice, s.d * s.d) },
      { label: 'Removed part x − Px', value: matrixOver(s.residual, s.d) },
      { label: 'Inner product of v and removed part', value: complexOver(s.residualOverlap, s.d) },
      { label: 'Squared length kept', value: complexOver(g(s.projectedNorm2Num), s.d * s.d) },
      { label: 'Squared length removed', value: complexOver(g(s.residualNorm2Num), s.d * s.d) },
      { label: 'Arithmetic', value: 'Exact integer and rational arithmetic.' },
    ];
  },
};

const guessValue = runMathLab(mathLab, defaults(mathLab)).find(row => row.label === "Kept part Px")?.value;
const guessChoices = ["[3] ; [1]", "[4] ; [4]", "[2] ; [2]"] as const;
export const guess = makeGuess({
  question: "Project the starting x = (3, 1)ᵀ onto the line through v = (1, 1)ᵀ. What is kept?",
  choices: guessChoices,
  answer: guessChoices.findIndex(choice => choice === guessValue),
  why: "For the starting v, the projection keeps the average of the two input coordinates in both entries.",
});
