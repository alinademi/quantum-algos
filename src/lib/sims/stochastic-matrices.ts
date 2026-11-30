import { makeGuess } from '../guess.ts';
// Exact rational probability vectors and finite column-stochastic maps.
import { defaults, runMathLab, InputError, type MathLab } from './math-lab.ts';
import { fraction, type Fraction } from './matrices.ts';
import { parseInteger } from './modular-arithmetic.ts';

export type RationalMatrix = Fraction[][];
const zero = fraction(0n,1n);
const add = (a:Fraction,b:Fraction) => fraction(a.numerator*b.denominator+b.numerator*a.denominator,a.denominator*b.denominator);
const mul = (a:Fraction,b:Fraction) => fraction(a.numerator*b.numerator,a.denominator*b.denominator);
const sum = (a:Fraction[]) => a.reduce(add,zero);
const isOne = (a:Fraction) => a.numerator===a.denominator;
const nonnegative = (a:Fraction) => a.denominator>0n && a.numerator>=0n;
const ftext = (a:Fraction) => a.denominator===1n?String(a.numerator):a.numerator+'/'+a.denominator;
const vtext = (v:Fraction[]) => '['+v.map(ftext).join(', ')+']ᵀ';
const mtext = (m:RationalMatrix) => '['+m.map(r=>'['+r.map(ftext).join(', ')+']').join('; ')+']';

function shape(a:RationalMatrix):[number,number] {
  const n=a[0]?.length ?? 0;
  if(!a.length || !n || a.some(row=>row.length!==n)) throw new InputError('A matrix must have equal-length nonempty rows.');
  return [a.length,n];
}
export function parseRational(text:string, label='Probability'):Fraction {
  if(text.includes('.')) throw new InputError(label+': use fractions like 1/2, not decimals.');
  const pieces=text.trim().split('/');
  if(pieces.length>2 || pieces.length<1) throw new InputError(label+': use an integer or a fraction like 3/4.');
  const p=parseInteger(pieces[0],label+' numerator',12),q=pieces.length===2?parseInteger(pieces[1],label+' denominator',12):1n;
  if(q<=0n) throw new InputError(label+': fraction denominators must be positive.');
  return fraction(p,q);
}
export function parseMatrix2(text:string,label='Matrix'):RationalMatrix {
  const rows=text.split(';').map(row=>row.split(','));
  if(rows.length!==2 || rows.some(row=>row.length!==2)) throw new InputError(label+': use two rows with two entries each, like 3/4,1/2;1/4,1/2.');
  return rows.map((row,i)=>row.map((x,j)=>parseRational(x,label+' row '+(i+1)+', column '+(j+1))));
}
export function columnSums(a:RationalMatrix):Fraction[] {
  const [,n]=shape(a);
  return Array.from({length:n},(_,j)=>sum(a.map(row=>row[j])));
}
export function rowSums(a:RationalMatrix):Fraction[] {
  shape(a);
  return a.map(sum);
}
export function isProbabilityVector(v:Fraction[]):boolean {
  return v.length>0 && v.every(nonnegative) && isOne(sum(v));
}
export function isColumnStochastic(a:RationalMatrix):boolean {
  shape(a);
  return a.every(row=>row.every(nonnegative))&&columnSums(a).every(isOne);
}
/** A valid m-by-n stochastic map sends a probability vector of length n to one of length m. */
export function applyStochastic(a:RationalMatrix,v:Fraction[]):Fraction[] {
  if(!isColumnStochastic(a)) throw new InputError('Each matrix entry must be nonnegative and each column must sum to 1.');
  if(!isProbabilityVector(v)) throw new InputError('Probability entries must be nonnegative and sum to 1.');
  if(a[0].length!==v.length) throw new InputError('The number of input probabilities must match the matrix columns.');
  return a.map(row=>sum(row.map((x,j)=>mul(x,v[j]))));
}
/** Apply first, then second: matrix second * first. */
export function composeStochastic(first:RationalMatrix,second:RationalMatrix):RationalMatrix {
  if(!isColumnStochastic(first) || !isColumnStochastic(second)) throw new InputError('Both matrices must be column-stochastic.');
  const [m,n]=shape(first),[p,q]=shape(second);
  if(q!==m) throw new InputError('The second matrix needs one column per row of the first matrix.');
  return Array.from({length:p},(_,i)=>Array.from({length:n},(_,j)=>sum(second[i].map((x,k)=>mul(x,first[k][j])))));
}

export const mathLab:MathLab={
  controls:[
    {key:'p',label:'Initial probabilities (0, 1)',initial:'1,0',hint:'Two fractions or integers, separated by a comma.'},
    {key:'m',label:'First matrix M',initial:'3/4,1/2;1/4,1/2',hint:'Commas between columns, semicolon between rows. All entries nonnegative; each column must sum to 1.'},
    {key:'n',label:'Second matrix N',initial:'0,1;1,0',hint:'The same format as M. Integers up to 12 digits in each fraction.'},
  ],
  run:({p,m,n})=>{
    const v=p.split(',').map((x,j)=>parseRational(x,'Initial probabilities p, entry '+(j+1))),M=parseMatrix2(m,'Matrix M'),N=parseMatrix2(n,'Matrix N');
    if(v.length!==2||!isProbabilityVector(v)) throw new InputError('Enter two nonnegative input probabilities summing to 1.');
    if(!isColumnStochastic(M)) throw new InputError('Matrix M needs nonnegative entries and each column must sum to 1.');
    if(!isColumnStochastic(N)) throw new InputError('Matrix N needs nonnegative entries and each column must sum to 1.');
    const mp=applyStochastic(M,v),nm=composeStochastic(M,N),mn=composeStochastic(N,M);
    return [
      {label:'Column sums of M',value:columnSums(M).map(ftext).join(', ')},
      {label:'Row sums of M',value:rowSums(M).map(ftext).join(', ')},
      {label:'Column sums of N',value:columnSums(N).map(ftext).join(', ')},
      {label:'Initial probability vector p',value:vtext(v)},
      {label:'After M: Mp',value:vtext(mp)},
      {label:'After M twice: M²p',value:vtext(applyStochastic(M,mp))},
      {label:'M then N: composite NM',value:mtext(nm)},
      {label:'M then N: NMp',value:vtext(applyStochastic(nm,v))},
      {label:'N then M: MNp',value:vtext(applyStochastic(mn,v))},
      {label:'Sum of final probabilities',value:ftext(sum(applyStochastic(nm,v)))},
    ];
  },
};

const guessValue = runMathLab(mathLab, defaults(mathLab)).find(row => row.label === "After M: Mp")?.value;
const guessChoices = ["[3/4, 1/4]ᵀ", "[3/4, 1/2]ᵀ", "[1/4, 3/4]ᵀ"] as const;
export const guess = makeGuess({
  question: "Start in state 0 and apply the starting matrix M. What is the resulting probability column?",
  choices: guessChoices,
  answer: guessChoices.findIndex(choice => choice === guessValue),
  why: "At p = (1, 0)ᵀ, multiplying by M picks its first column, not its first row.",
});
