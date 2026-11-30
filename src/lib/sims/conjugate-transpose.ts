import { makeGuess } from '../guess.ts';
import { defaults, runMathLab, InputError, parseComplexParts, type MathLab } from './math-lab.ts';
import { gcd } from './modular-arithmetic.ts';

// Gaussian integers (complex numbers with integer real and imaginary parts).
export type G = { re: bigint; im: bigint };
export type GMatrix = G[][];
export const g = (re: bigint, im = 0n): G => ({ re, im });
export const gadd = (a: G, b: G): G => g(a.re + b.re, a.im + b.im);
export const gmul = (a: G, b: G): G => g(a.re * b.re - a.im * b.im, a.re * b.im + a.im * b.re);
export const gconj = (a: G): G => g(a.re, -a.im);

function shape(matrix: GMatrix): [number, number] {
  if (!matrix.length || !matrix[0].length || matrix.some(row => row.length !== matrix[0].length))
    throw new InputError('A matrix must have at least one row and column, with every row the same length.');
  return [matrix.length, matrix[0].length];
}

export function parseGaussianMatrix(text: string, label = 'Matrix'): GMatrix {
  if (text.length > 200) throw new InputError(label + ': use at most three rows and three columns.');
  const rows = text.trim().split(';').map((row, i) => row.trim().split(/\s+/).map((entry, j) => {
    const [re, im] = parseComplexParts(entry, label + ', row ' + (i + 1) + ', column ' + (j + 1), 200, true, 1000n);
    return g(re, im);
  }));
  if (!rows.length || !rows[0].length || rows.some(row => row.length !== rows[0].length))
    throw new InputError(label + ': use equal-length nonempty rows.');
  if (rows.length > 3 || rows[0].length > 3) throw new InputError(label + ': use at most three rows and three columns.');
  return rows;
}

export function adjoint(matrix: GMatrix): GMatrix {
  const [, n] = shape(matrix);
  return Array.from({ length: n }, (_, j) => matrix.map(row => gconj(row[j])));
}
export function multiply(a: GMatrix, b: GMatrix): GMatrix {
  const [, n] = shape(a), [p, q] = shape(b);
  if (n !== p) throw new InputError('A must have as many columns as B has rows for their product.');
  return a.map(row => Array.from({ length: q }, (_, j) => row.reduce((sum, z, k) => gadd(sum, gmul(z, b[k][j])), g(0n))));
}

export function formatG(z: G): string {
  if (!z.im) return String(z.re);
  const mag = z.im < 0n ? -z.im : z.im;
  const imaginary = (mag === 1n ? '' : String(mag)) + 'i';
  return z.re === 0n ? (z.im < 0n ? '-' : '') + imaginary : String(z.re) + (z.im < 0n ? '-' : '+') + imaginary;
}
export function formatGOver(z: G, d: bigint): string {

  const divisor = gcd(gcd(z.re, z.im), d);
  const num = g(z.re / divisor, z.im / divisor), den = d / divisor;
  if (den === 1n) return formatG(num);
  return (num.re !== 0n && num.im !== 0n ? '(' + formatG(num) + ')' : formatG(num)) + '/' + den;
}
export const formatMatrix = (a: GMatrix): string => a.map(row => '[' + row.map(formatG).join(', ') + ']').join(' ');

export const mathLab: MathLab = {
  controls: [
    { key: 'a', label: 'Matrix A', initial: 'i 2', hint: 'Whole numbers or complex integers like 2-i. Space between entries, semicolon between rows.' },
    { key: 'b', label: 'Matrix B', initial: '3; i', hint: 'Use at most three rows and columns; keep each part from -1000 to 1000.' },
  ],
  run: ({a,b}) => {
    const A = parseGaussianMatrix(a, "Matrix A"), B = parseGaussianMatrix(b, "Matrix B");
    const ad = adjoint(A), bd = adjoint(B), product = multiply(A, B);
    return [
      { label: 'A†', value: formatMatrix(ad) },
      { label: 'B†', value: formatMatrix(bd) },
      { label: 'AB', value: formatMatrix(product) },
      { label: '(AB)†', value: formatMatrix(adjoint(product)) },
      { label: 'B†A†', value: formatMatrix(multiply(bd, ad)) },
      { label: 'Precision', value: 'Exact integer arithmetic' },
    ];
  },
};

const guessValue = runMathLab(mathLab, defaults(mathLab)).find(row => row.label === "(AB)†")?.value;
const guessChoices = ["[-5i]", "[5i]", "[-i]"] as const;
export const guess = makeGuess({
  question: "With A = (i, 2) and B = (3, i)ᵀ, what is (AB)†?",
  choices: guessChoices,
  answer: guessChoices.findIndex(choice => choice === guessValue),
  why: "At these starting matrices, AB = 5i, and the conjugate transpose of that one-entry matrix is −5i.",
});
