import { makeGuess } from '../guess.ts';
// Exact calculations with complex integer matrix entries.
import { defaults, runMathLab, InputError, type MathLab } from './math-lab.ts';
import { type G, type GMatrix, g, gadd, gmul, adjoint, multiply, parseGaussianMatrix, formatMatrix } from './conjugate-transpose.ts';

const eq = (a: G, b: G): boolean => a.re === b.re && a.im === b.im;
const sub = (a: G, b: G): G => g(a.re - b.re, a.im - b.im);
const square = (a: GMatrix): boolean => a.length > 0 && a.every(row => row.length === a.length);
const zero = (m: GMatrix): boolean => m.every(row => row.every(z => eq(z, g(0n))));
export const equalMatrices = (a: GMatrix, b: GMatrix): boolean =>
  a.length === b.length && a.every((row, i) => row.length === b[i].length && row.every((z,j) => eq(z,b[i][j])));

export function commutators(a: GMatrix, b: GMatrix) {
  if (!square(a) || !square(b) || a.length !== b.length)
    throw new InputError('A and B must be square matrices of the same size.');
  const ab = multiply(a,b), ba = multiply(b,a);
  const commutator = ab.map((r,i) => r.map((z,j) => sub(z,ba[i][j])));
  const anticommutator = ab.map((r,i) => r.map((z,j) => gadd(z,ba[i][j])));
  const commute = zero(commutator);
  const anticommute = zero(anticommutator);
  const bothHermitian = equalMatrices(a,adjoint(a)) && equalMatrices(b,adjoint(b));
  return {ab, ba, commutator, anticommutator, commute, anticommute, bothHermitian};
}

/** A nonzero column v is an eigenvector iff Av is a scalar multiple of v.
 * Check this by cross multiplication, so no approximate division is needed. */
export function isEigenvector(a: GMatrix, v: GMatrix): boolean {
  if (!square(a) || v.length !== a.length || v.some(r => r.length !== 1))
    throw new InputError('Enter a column vector with as many entries as the matrix has rows.');
  const pivot = v.findIndex(r => !eq(r[0],g(0n)));
  if (pivot < 0) throw new InputError('The zero vector is not an eigenvector.');
  const av = multiply(a,v);
  return av.every((row,i) => eq(gmul(row[0],v[pivot][0]),gmul(v[i][0],av[pivot][0])));
}

export const mathLab: MathLab = {
  controls: [
    {key:'a',label:'Matrix A',initial:'0 1; 1 0',hint:'Whole numbers or complex integers like 2-i. Separate entries by spaces and rows by semicolons. Up to 3 by 3.'},
    {key:'b',label:'Matrix B',initial:'1 0; 0 -1',hint:'Same square shape as A. Each real or imaginary part must be from -1000 to 1000.'},
    {key:'v',label:'Candidate eigenvector v (column)',initial:'1; 0',hint:'One entry per row, separated by semicolons. Must be nonzero.'},
  ],
  run: ({a,b,v}) => {
    const A = parseGaussianMatrix(a, "Matrix A"), B = parseGaussianMatrix(b, "Matrix B"), V = parseGaussianMatrix(v, "Vector v");
    const r = commutators(A,B);
    const common = isEigenvector(A,V) && isEigenvector(B,V);
    return [
      {label:'AB',value:formatMatrix(r.ab)},
      {label:'BA',value:formatMatrix(r.ba)},
      {label:'Commutator [A,B] = AB − BA',value:formatMatrix(r.commutator)},
      {label:'Anticommutator {A,B} = AB + BA',value:formatMatrix(r.anticommutator)},
      {label:'Commute?',value:r.commute?'Yes':'No'},
      {label:'Anticommute?',value:r.anticommute?'Yes':'No'},
      {label:'v a common eigenvector?',value:common?'Yes':'No'},
      {label:'Common eigenbasis?',value:!r.commute?'No complete common eigenbasis.':r.bothHermitian?'Yes, a common orthonormal eigenbasis exists.':'They commute, but that alone does not prove an eigenbasis exists.'},
    ];
  },
};

const guessValue = runMathLab(mathLab, defaults(mathLab)).find(row => row.label === "Commute?")?.value;
const guessChoices = ["Yes", "No"] as const;
export const guess = makeGuess({
  question: "For the starting A = X and B = Z, do they commute?",
  choices: guessChoices,
  answer: guessChoices.findIndex(choice => choice === guessValue),
  why: "With X and Z, AB = −BA and AB is nonzero, so swapping their order changes the product.",
});
