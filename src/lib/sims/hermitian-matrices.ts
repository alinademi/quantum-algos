import { makeGuess } from '../guess.ts';
import { defaults, runMathLab, InputError, type MathLab } from './math-lab.ts';
import { g, gmul, gconj, adjoint, parseGaussianMatrix, formatMatrix, formatG } from './conjugate-transpose.ts';
import type { G, GMatrix } from './conjugate-transpose.ts';
import { roots, integer, subtractInt, formatRadical } from './eigen.ts';
import type { Radical } from './eigen.ts';

export function isHermitian(A: GMatrix): boolean {
  return A.length>0 && A.every((row,j)=>row.length===A.length &&
    row.every((z,k)=>A[k]?.[j]?.re===z.re && A[k]?.[j]?.im===-z.im));
}

export type HermitianVector = { first: G; second: Radical };
export type HermitianPair = { lambda: Radical; vector: HermitianVector };
export function hermitianPairs(A:GMatrix):{pairs:[HermitianPair,HermitianPair];repeated:boolean}{
  if(A.length!==2||!isHermitian(A))throw new InputError('Enter a two-by-two Hermitian matrix.');
  const [[a,b],[,d]]=A;
  const magnitude=b.re*b.re+b.im*b.im;
  const delta=(a.re-d.re)**2n+4n*magnitude;
  if(!magnitude){
    return {
      pairs:[
        {lambda:integer(a.re,delta),vector:{first:g(1n),second:integer(0n,delta)}},
        {lambda:integer(d.re,delta),vector:{first:g(0n),second:integer(1n,delta)}},
      ],
      repeated:a.re===d.re,
    };
  }
  const [x,y]=roots(a.re+d.re,delta);
  return {pairs:[
    {lambda:x,vector:{first:b,second:subtractInt(x,a.re)}},
    {lambda:y,vector:{first:b,second:subtractInt(y,a.re)}}
  ],repeated:false};
}

/** Exact conjugate inner product represented as (r + q sqrt(delta) + i im)/4. */
export function pairInner(a:HermitianVector,b:HermitianVector):{r:bigint;q:bigint;im:bigint}{
  const z=gmul(gconj(a.first),b.first), x=a.second,y=b.second;
  if(x.delta!==y.delta||x.delta<0n)throw new Error('The vectors must use the same real radical.');
  return {r:4n*z.re+x.r*y.r+x.q*y.q*x.delta,q:x.r*y.q+x.q*y.r,im:4n*z.im};
}
const formatVector=(v:HermitianVector):string=>'('+formatG(v.first)+', '+formatRadical(v.second)+')ᵀ';

export const mathLab:MathLab={
  controls:[{key:'a',label:'Complex matrix H',initial:'2 i; -i 2',hint:'Enter a b; c d. Use whole numbers or complex integers like 2-i; each part from -1000 to 1000.'}],
  run:({a})=>{
    const A=parseGaussianMatrix(a, "Complex matrix H");
    if(A.length!==2||A[0].length!==2)throw new InputError('Enter a matrix with two rows and two columns.');
    const rows=[{label:'H†',value:formatMatrix(adjoint(A))},{label:'Hermitian?',value:isHermitian(A)?'Yes':'No'}];
    if(!isHermitian(A))return [...rows,{label:'Eigenvalue guarantee',value:'Only Hermitian matrices are solved in this lab.'}];
    const {pairs,repeated}=hermitianPairs(A);
    const inner=pairInner(pairs[0].vector,pairs[1].vector);
    if(inner.r!==0n||inner.q!==0n||inner.im!==0n)throw new Error('Unexpected nonzero inner product.');
    return [...rows,
      ...pairs.map((p,j)=>({label:'Eigenvalue and vector '+(j+1),value:formatRadical(p.lambda)+'; '+formatVector(p.vector)})),
      {label:'Inner product of listed vectors',value:String(inner.r/4n)},
      {label:'Eigenvalue type',value:repeated?'Repeated; every nonzero vector is an eigenvector':'Distinct real numbers'},
      {label:'Precision',value:'Exact; square roots are left symbolic'},
    ];
  },
};

const guessValue = runMathLab(mathLab, defaults(mathLab)).find(row => row.label === "Inner product of listed vectors")?.value;
const guessChoices = ["0", "2", "-2"] as const;
export const guess = makeGuess({
  question: "What is the inner product of the two displayed eigenvectors of the starting Hermitian matrix?",
  choices: guessChoices,
  answer: guessChoices.findIndex(choice => choice === guessValue),
  why: "The starting matrix has eigenvectors (i, 1)ᵀ and (i, −1)ᵀ for distinct eigenvalues; their inner product is 1 − 1.",
});
