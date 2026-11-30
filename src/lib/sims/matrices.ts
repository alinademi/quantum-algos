import { makeGuess } from '../guess.ts';
// Matrix arithmetic on integer entries; inverses are represented by exact reduced fractions.
import { defaults, runMathLab, InputError, type MathLab } from './math-lab.ts';
import { parseInteger } from './vectors.ts';

export type IntMatrix = bigint[][];
export type Fraction = { numerator: bigint; denominator: bigint };

function shape(a: IntMatrix): [number, number] {
  const n=a[0]?.length ?? 0;
  if (!a.length || !n || a.some(row=>row.length!==n)) throw new InputError('A matrix must have at least one row and column, with equal row lengths.');
  return [a.length,n];
}

export function parseMatrix2(text:string,label:string): IntMatrix {
  const rows=text.split(';').map(r=>r.split(','));
  if(rows.length!==2 || rows.some(r=>r.length!==2)) throw new InputError(label+': enter a 2 by 2 matrix like 1,2;3,4 (semicolon between rows).');
  return rows.map((r,i)=>r.map((s,j)=>parseInteger(s,label+' row '+(i+1)+', column '+(j+1))));
}

export function matrixVector(a:IntMatrix,v:bigint[]): bigint[] {
  const [,n]=shape(a);
  if(n!==v.length) throw new InputError('The matrix must have as many columns as the vector has entries.');
  return a.map(r=>r.reduce((sum,x,k)=>sum+x*v[k],0n));
}

export function matrixMultiply(a:IntMatrix,b:IntMatrix): IntMatrix {
  const [,n]=shape(a),[p,q]=shape(b);
  if(n!==p) throw new InputError('The first matrix must have as many columns as the second has rows.');
  return a.map(r=>Array.from({length:q},(_,j)=>r.reduce((sum,x,k)=>sum+x*b[k][j],0n)));
}

export function transpose(a:IntMatrix): IntMatrix {
  const [,n]=shape(a);
  return Array.from({length:n},(_,j)=>a.map(r=>r[j]));
}
export const identity=(n:number):IntMatrix=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?1n:0n));

function gcd(a:bigint,b:bigint):bigint {
  a=a<0n?-a:a; b=b<0n?-b:b;
  while(b!==0n) [a,b]=[b,a%b];
  return a;
}
export function fraction(n:bigint,d:bigint):Fraction {
  if(d===0n) throw new InputError('A denominator cannot be zero.');
  if(d<0n){n=-n;d=-d;}
  const g=gcd(n,d);
  return {numerator:n/g,denominator:d/g};
}

export function determinant2(a:IntMatrix):bigint {
  const [m,n]=shape(a);
  if(m!==2 || n!==2) throw new InputError('This calculation needs a 2 by 2 matrix.');
  return a[0][0]*a[1][1]-a[0][1]*a[1][0];
}

export function inverse2(a:IntMatrix): Fraction[][] | null {
  const det=determinant2(a);
  if(det===0n) return null;
  const [[w,x],[y,z]]=a;
  return [[fraction(z,det),fraction(-x,det)],[fraction(-y,det),fraction(w,det)]];
}

const ftext=({numerator:n,denominator:d}:Fraction)=>d===1n?String(n):n+'/'+d;
const mtext=(a:readonly (readonly (bigint | Fraction)[])[]):string=>'['+a.map(r=>'['+r.map(x=>typeof x==='bigint'?String(x):ftext(x)).join(', ')+']').join('; ')+']';

export const mathLab: MathLab = {
  controls: [
    { key:'a',label:'Matrix A',initial:'1,1;0,1',hint:'Whole-number entries. Put commas between columns, a semicolon between rows.' },
    { key:'b',label:'Matrix B',initial:'1,0;1,1',hint:'Another 2 by 2 integer matrix.' },
    { key:'v',label:'Vector v (column)',initial:'2,3',hint:'Two whole numbers, separated by a comma.' },
  ],
  run:({a:aText,b:bText,v:vText})=>{
    const a=parseMatrix2(aText,'Matrix A'), b=parseMatrix2(bText,'Matrix B');
    const entries=vText.split(',');
    if(entries.length!==2) throw new InputError('Vector v: enter two whole numbers separated by a comma.');
    const v=entries.map((s,i)=>parseInteger(s,'Vector entry '+(i+1)));
    const inverse=inverse2(a);
    return [
      {label:'Av (column)',value:'['+matrixVector(a,v).join(', ')+']ᵀ'},
      {label:'AB',value:mtext(matrixMultiply(a,b))},
      {label:'BA',value:mtext(matrixMultiply(b,a))},
      {label:'Identity I',value:mtext(identity(2))},
      {label:'Transpose of A',value:mtext(transpose(a))},
      {label:'Determinant of A',value:String(determinant2(a))},
      {label:'Inverse of A',value:inverse?mtext(inverse):'No inverse: determinant is zero.'},
    ];
  },
};

const guessValue = runMathLab(mathLab, defaults(mathLab)).find(row => row.label === "Av (column)")?.value;
const guessChoices = ["[2, 5]ᵀ", "[2, 3]ᵀ", "[5, 3]ᵀ"] as const;
export const guess = makeGuess({
  question: "For the starting A and v = (2, 3)ᵀ, what is Av?",
  choices: guessChoices,
  answer: guessChoices.findIndex(choice => choice === guessValue),
  why: "In the starting A, the first row adds both coordinates and the second row keeps the second coordinate.",
});
