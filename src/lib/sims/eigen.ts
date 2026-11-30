import { makeGuess } from '../guess.ts';
import { defaults, runMathLab, InputError, type MathLab } from './math-lab.ts';
import { parseGaussianMatrix } from './conjugate-transpose.ts';

export type IntMatrix2 = [[bigint,bigint],[bigint,bigint]];

// The exact number (r + q sqrt(delta))/2. If delta < 0, use i sqrt(-delta).
export type Radical = { r: bigint; q: bigint; delta: bigint };
export const integer = (n: bigint, delta=0n): Radical => ({ r: 2n*n, q: 0n, delta });
export const subtractInt = (r: Radical, n: bigint): Radical => ({ ...r, r: r.r - 2n*n });
export const roots = (trace: bigint, delta: bigint): Radical[] =>
  delta === 0n ? [{ r: trace, q: 0n, delta }] : [{ r: trace, q: 1n, delta }, { r: trace, q: -1n, delta }];

function integerSqrt(n: bigint): bigint {
  let low=0n, high=n+1n;
  while(high-low>1n){
    const mid=(low+high)/2n;
    if(mid*mid<=n) low=mid; else high=mid;
  }
  return low;
}
const half = (n:bigint):string => n%2n===0n ? String(n/2n) : String(n)+'/2';
export function formatRadical(z: Radical): string {
  if (!z.q || !z.delta) return half(z.r);
  const magnitude=z.delta<0n?-z.delta:z.delta;
  const sq=integerSqrt(magnitude), perfect=sq*sq===magnitude;
  if(z.delta>0n && perfect) return half(z.r+z.q*sq);
  let rest=perfect?1n:magnitude, outside=perfect?sq:1n;
  // All radicands from the lab are <= 12,000,000. For larger direct
  // calls, still preserve the exact value without unbounded factoring.
  for(let p=2n; p*p<=rest && p<=3500n; p++){
    while(rest%(p*p)===0n){rest/=p*p;outside*=p;}
  }
  const term=z.delta<0n?(rest===1n?'i':'i√'+rest):'√'+rest;
  let coeff=z.q*outside;
  let r=z.r;
  const divisible = r%2n===0n&&coeff%2n===0n;
  if(divisible){r/=2n;coeff/=2n;}
  const mag=coeff<0n?-coeff:coeff;
  const text=(mag===1n?'':String(mag))+term;
  const numerator=r===0n?(coeff<0n?'-':'')+text:String(r)+(coeff<0n?'-':'+')+text;
  return divisible?numerator:r===0n?numerator+'/2':'('+numerator+')/2';
}

export type Eigenpair = { lambda: Radical; vector: [Radical, Radical] };
export function eigenpairs(A: IntMatrix2): { trace: bigint; determinant: bigint; delta: bigint; pairs: Eigenpair[]; scalar: boolean } {
  const [[a,b],[c,d]]=A;
  const trace=a+d, determinant=a*d-b*c, delta=trace*trace-4n*determinant;
  const scalar=b===0n&&c===0n&&a===d;
  let pairs: Eigenpair[];
  if(b===0n&&c===0n){
    pairs=[{lambda:integer(a,delta),vector:[integer(1n,delta),integer(0n,delta)]}];
    if(!scalar) pairs.push({lambda:integer(d,delta),vector:[integer(0n,delta),integer(1n,delta)]});
  }else {
    pairs=roots(trace,delta).map(lambda=>({
      lambda,vector:b!==0n?[integer(b,delta),subtractInt(lambda,a)]:[subtractInt(lambda,d),integer(c,delta)],
    }));
  }
  return {trace,determinant,delta,pairs,scalar};
}
export function parseReal2(text: string): IntMatrix2 {
  let parsed;
  try { parsed=parseGaussianMatrix(text, "Real matrix A"); }
  catch (error) {
    if (!(error instanceof InputError)) throw error;
    throw new InputError('Real matrix A: enter four real whole numbers from -1000 to 1000: a b; c d.');
  }
  if(parsed.length!==2||parsed[0].length!==2||parsed.some(row=>row.some(z=>z.im!==0n))) throw new InputError('Real matrix A: enter a two-row, two-column matrix of real whole numbers.');
  return [[parsed[0][0].re,parsed[0][1].re],[parsed[1][0].re,parsed[1][1].re]];
}
export const formatVector=(v:Radical[]):string=>'('+v.map(formatRadical).join(', ')+')ᵀ';
export const mathLab: MathLab = {
  controls:[{key:'a',label:'Real matrix A',initial:'2 1; 1 2',hint:'Enter four whole numbers from -1000 to 1000: a b; c d.'}],
  run:({a})=>{
    const result=eigenpairs(parseReal2(a));
    return [
      {label:'Trace',value:String(result.trace)},
      {label:'Determinant',value:String(result.determinant)},
      {label:'Discriminant',value:String(result.delta)},
      ...result.pairs.map((pair,index)=>({label:'Eigenvalue and vector '+(index+1),value:formatRadical(pair.lambda)+'; '+formatVector(pair.vector)})),
      {label:'Eigenvectors',value:result.scalar?'Every nonzero vector': result.pairs.length===1?'All nonzero multiples of the listed vector':'All nonzero multiples of either listed vector'},
      {label:'Precision',value:'Exact; square roots are left symbolic'},
    ];
  },
};

const guessValue = runMathLab(mathLab, defaults(mathLab)).find(row => row.label === "Eigenvalue and vector 1")?.value;
const guessChoices = ["2; (1, 1)ᵀ", "1; (1, 1)ᵀ", "3; (1, 1)ᵀ"] as const;
export const guess = makeGuess({
  question: "What is the larger eigenvalue of the starting matrix, with an eigenvector?",
  choices: guessChoices,
  answer: guessChoices.findIndex(choice => choice === guessValue),
  why: "For the starting A, multiplying (1, 1)ᵀ returns (3, 3)ᵀ, and the other eigenvalue is 1.",
});
