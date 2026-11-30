import { InputError, type MathLab } from './math-lab.ts';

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

export function parseGaussianMatrix(text: string): GMatrix {
  if (text.length > 200) throw new InputError('Use at most three rows and three columns.');
  const rows = text.trim().split(';').map(row => row.trim().split(/\s+/).map(entry => {
    if (!/^[+-]?\d+(?:,[+-]?\d+)?$/.test(entry)) throw new InputError('Enter whole numbers, or real,imaginary pairs like 2,-1.');
    const [r, im = 0n] = entry.split(',').map(BigInt);
    if (r < -1000n || r > 1000n || im < -1000n || im > 1000n)
      throw new InputError('Keep each real and imaginary part between -1000 and 1000.');
    return g(r, im);
  }));
  const [m, n] = shape(rows);
  if (m > 3 || n > 3) throw new InputError('Use at most three rows and three columns.');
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
export const formatMatrix = (a: GMatrix): string => a.map(row => '[' + row.map(formatG).join(', ') + ']').join(' ');

export const mathLab: MathLab = {
  controls: [
    { key: 'a', label: 'Matrix A', initial: '0,1 2', hint: 'Whole numbers or real,imaginary pairs. Space between entries, semicolon between rows.' },
    { key: 'b', label: 'Matrix B', initial: '3; 0,1', hint: 'Use at most three rows and columns; keep each part from -1000 to 1000.' },
  ],
  run: ({a,b}) => {
    const A = parseGaussianMatrix(a), B = parseGaussianMatrix(b);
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
