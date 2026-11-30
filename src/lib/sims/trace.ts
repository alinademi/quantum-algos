import { makeGuess } from '../guess.ts';
// Trace and a reversible change of coordinates with exact complex integers.
import { defaults, runMathLab, InputError, type MathLab } from './math-lab.ts';
import { type G, type GMatrix, g, gadd, multiply, parseGaussianMatrix, formatG, formatMatrix } from './conjugate-transpose.ts';
import { parseInteger } from './vectors.ts';

export function trace(a: GMatrix): G {
  if (!a.length || a.some(r=>r.length!==a.length))
    throw new InputError('Trace needs a square matrix with at least one row.');
  return a.reduce((sum,row,k)=>gadd(sum,row[k]),g(0n));
}

/** Given new basis columns S=[[1,t],[0,1]], represent the same map as S^-1 A S. */
export function shearBasis(a: GMatrix, t: bigint) {
  if(a.length!==2 || a.some(r=>r.length!==2))
    throw new InputError('The basis change in this lab needs a 2 by 2 matrix.');
  const s=[[g(1n),g(t)],[g(0n),g(1n)]];
  const sinv=[[g(1n),g(-t)],[g(0n),g(1n)]];
  return {s,sinv,transformed:multiply(sinv,multiply(a,s))};
}

export const mathLab: MathLab = {
  controls: [
    {key:'a',label:'Matrix A',initial:'1 2; 3 4',hint:'Use 2 by 2 entries; whole numbers or complex integers like 2-i. Space between entries, semicolon between rows.'},
    {key:'b',label:'Matrix B',initial:'0 1; 0 0',hint:'Another 2 by 2 matrix. Each part from -1000 to 1000.'},
    {key:'t',label:'Basis tilt t',initial:'1',hint:'A signed whole number (up to nine digits). The new second basis vector is (t,1).'},
  ],
  run: ({a,b,t}) => {
    const A=parseGaussianMatrix(a, "Matrix A"),B=parseGaussianMatrix(b, "Matrix B");
    if(A.length!==2 || B.length!==2 || [...A,...B].some(r=>r.length!==2))
      throw new InputError('This lab needs two 2 by 2 matrices.');
    const ab=multiply(A,B),ba=multiply(B,A);
    const basis=shearBasis(A,parseInteger(t,'Basis tilt t'));
    return [
      {label:'Trace of A',value:formatG(trace(A))},
      {label:'AB',value:formatMatrix(ab)},
      {label:'BA',value:formatMatrix(ba)},
      {label:'Trace of AB',value:formatG(trace(ab))},
      {label:'Trace of BA',value:formatG(trace(ba))},
      {label:'New basis columns S',value:formatMatrix(basis.s)},
      {label:'Same map in new coordinates S⁻¹AS',value:formatMatrix(basis.transformed)},
      {label:'Trace of S⁻¹AS',value:formatG(trace(basis.transformed))},
    ];
  },
};

const guessValue = runMathLab(mathLab, defaults(mathLab)).find(row => row.label === "Trace of S⁻¹AS")?.value;
const guessChoices = ["9", "5", "-5"] as const;
export const guess = makeGuess({
  question: "For the starting matrix A, what is its trace after the change of basis S?",
  choices: guessChoices,
  answer: guessChoices.findIndex(choice => choice === guessValue),
  why: "At the starting A, the trace is 1 + 4; S⁻¹AS is similar to A, so the trace stays 5.",
});
