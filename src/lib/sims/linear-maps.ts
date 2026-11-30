import { makeGuess } from '../guess.ts';
// Basis changes on real 2D vectors and linear maps with exact rational readouts.
import { defaults, runMathLab, InputError, type MathLab } from './math-lab.ts';
import { type IntMatrix, type Fraction, fraction, parseMatrix2, inverse2, matrixVector } from './matrices.ts';
import { parseInteger } from './vectors.ts';

export type RationalMatrix = Fraction[][];
const zero = fraction(0n,1n);
const asRational = (a:IntMatrix):RationalMatrix=>a.map(row=>row.map(n=>fraction(n,1n)));
const column = (v:bigint[]):RationalMatrix=>v.map(n=>[fraction(n,1n)]);
const add = (a:Fraction,b:Fraction)=>fraction(a.numerator*b.denominator+b.numerator*a.denominator,a.denominator*b.denominator);
const mul = (a:Fraction,b:Fraction)=>fraction(a.numerator*b.numerator,a.denominator*b.denominator);

export function rationalProduct(a:RationalMatrix,b:RationalMatrix):RationalMatrix {
  const n=a[0]?.length??0,m=b[0]?.length??0;
  if(!n || !m || a.some(row=>row.length!==n) || b.some(row=>row.length!==m) || n!==b.length)
    throw new InputError('Matrix rows must have equal lengths, and the first matrix columns must match the second matrix rows.');
  return a.map(row=>Array.from({length:m},(_,j)=>row.reduce((sum,x,k)=>add(sum,mul(x,b[k][j])),zero)));
}

export function basisChange(a:IntMatrix,p:IntMatrix,q:IntMatrix,x:bigint[]) {
  if(a.length!==2 || a.some(row=>row.length!==2) || x.length!==2)
    throw new InputError('Use a 2 by 2 map and a vector of two entries.');
  const pinv=inverse2(p),qinv=inverse2(q);
  if(!pinv) throw new InputError('The new input basis P is singular. Its two columns must be linearly independent.');
  if(!qinv) throw new InputError('The new output basis Q is singular. Its two columns must be linearly independent.');
  const A=asRational(a),P=asRational(p),Q=asRational(q);
  const xNew=rationalProduct(pinv,column(x));
  const yOld=column(matrixVector(a,x));
  const yP=rationalProduct(pinv,yOld),yQ=rationalProduct(qinv,yOld);
  const aP=rationalProduct(pinv,rationalProduct(A,P));
  const aQP=rationalProduct(qinv,rationalProduct(A,P));
  return {
    xNew,yOld,yP,yQ,aP,aQP,
    xReconstructed:rationalProduct(P,xNew),
    yPFromNew:rationalProduct(aP,xNew),
    yQFromNew:rationalProduct(aQP,xNew),
    yReconstructed:rationalProduct(Q,yQ),
  };
}

const ftext=(a:Fraction)=>a.denominator===1n?String(a.numerator):a.numerator+'/'+a.denominator;
const vtext=(a:RationalMatrix)=>'['+a.map(r=>ftext(r[0])).join(', ')+']ᵀ';
const mtext=(a:RationalMatrix)=>'['+a.map(r=>'['+r.map(ftext).join(', ')+']').join('; ')+']';

export const mathLab:MathLab={
  controls:[
    {key:'a',label:'Map A (standard coordinates)',initial:'2,0;0,1',hint:'Two rows of two whole numbers, commas between columns, semicolon between rows.'},
    {key:'p',label:'New input basis P (basis vectors are columns)',initial:'1,1;0,1',hint:'Use two independent columns, with whole-number entries.'},
    {key:'q',label:'New output basis Q (basis vectors are columns)',initial:'1,0;0,2',hint:'Can be the same as P or a different invertible matrix.'},
    {key:'x',label:'Input vector x (standard coordinates)',initial:'3,2',hint:'Two whole numbers, separated by a comma.'},
  ],
  run:({a,p,q,x})=>{
    const A=parseMatrix2(a,'Map A'),P=parseMatrix2(p,'Basis P'),Q=parseMatrix2(q,'Basis Q');
    const entries=x.split(',');
    if(entries.length!==2) throw new InputError('Enter two whole-number vector entries separated by a comma.');
    const v=entries.map((s,i)=>parseInteger(s,'Vector entry '+(i+1)));
    const r=basisChange(A,P,Q,v);
    return [
      {label:'Input in basis P: P⁻¹x',value:vtext(r.xNew)},
      {label:'Reconstruct input: P(P⁻¹x)',value:vtext(r.xReconstructed)},
      {label:'Output Ax (standard coordinates)',value:vtext(r.yOld)},
      {label:'Map using P for input and output: P⁻¹AP',value:mtext(r.aP)},
      {label:'Output in basis P: P⁻¹Ax',value:vtext(r.yP)},
      {label:'Same output via (P⁻¹AP)(P⁻¹x)',value:vtext(r.yPFromNew)},
      {label:'Map using P for input and Q for output: Q⁻¹AP',value:mtext(r.aQP)},
      {label:'Output in basis Q: Q⁻¹Ax',value:vtext(r.yQ)},
      {label:'Same output via (Q⁻¹AP)(P⁻¹x)',value:vtext(r.yQFromNew)},
      {label:'Reconstruct output in standard coordinates',value:vtext(r.yReconstructed)},
    ];
  },
};

const guessValue = runMathLab(mathLab, defaults(mathLab)).find(row => row.label === "Input in basis P: P⁻¹x")?.value;
const guessChoices = ["[3, 2]ᵀ", "[1, 2]ᵀ", "[5, 2]ᵀ"] as const;
export const guess = makeGuess({
  question: "For the starting x = (3, 2)ᵀ, what are its coordinates in basis P?",
  choices: guessChoices,
  answer: guessChoices.findIndex(choice => choice === guessValue),
  why: "With starting basis columns (1, 0)ᵀ and (1, 1)ᵀ, the weights 1 and 2 reconstruct x.",
});
