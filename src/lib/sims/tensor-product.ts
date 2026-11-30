import { makeGuess } from '../guess.ts';
// Kronecker products of matrices and column vectors with exact complex integers.
import { defaults, runMathLab, InputError, type MathLab } from './math-lab.ts';
import { type GMatrix, gmul, multiply, parseGaussianMatrix, formatMatrix, formatG } from './conjugate-transpose.ts';

function shape(a: GMatrix): [number,number] {
  if(!a.length || !a[0].length || a.some(row=>row.length!==a[0].length))
    throw new InputError('Each matrix needs at least one row and column, with equal row lengths.');
  return [a.length,a[0].length];
}

/** In fixed left-factor-first order, result[i*p+k][j*q+l] = A[i][j] B[k][l]. */
export function kronecker(a:GMatrix,b:GMatrix):GMatrix {
  const [m,n]=shape(a),[p,q]=shape(b);
  return Array.from({length:m*p},(_,r)=>Array.from({length:n*q},(_,s)=>
    gmul(a[Math.floor(r/p)][Math.floor(s/q)],b[r%p][s%q])));
}

export function vectorTensor(a:GMatrix,b:GMatrix):GMatrix {
  const [,m]=shape(a),[,n]=shape(b);
  if(m!==1 || n!==1) throw new InputError('Both vectors must be columns (one entry per row).');
  return kronecker(a,b);
}
const columnText=(a:GMatrix)=>'['+a.map(row=>formatG(row[0])).join(', ')+']ᵀ';

export const mathLab:MathLab={
  controls:[
    {key:'u',label:'Column vector u',initial:'2; 3',hint:'Separate entries by semicolons. A complex entry can be i or 2-i.'},
    {key:'v',label:'Column vector v',initial:'5; 7',hint:'Up to three entries, one per row. Each part from -1000 to 1000.'},
    {key:'a',label:'Matrix A',initial:'0 1; 1 0',hint:'Space between entries, semicolon between rows. Up to 3 by 3.'},
    {key:'b',label:'Matrix B',initial:'1 0; 0 1',hint:'Same input format as A; shape may differ.'},
  ],
  run:({u,v,a,b})=>{
    const U=parseGaussianMatrix(u, "Vector u"),V=parseGaussianMatrix(v, "Vector v"),A=parseGaussianMatrix(a, "Matrix A"),B=parseGaussianMatrix(b, "Matrix B");
    const uv=vectorTensor(U,V),ab=kronecker(A,B);
    const compatible=A[0].length===U.length && B[0].length===V.length;
    return [
      {label:'u ⊗ v (column, first factor slowest)',value:columnText(uv)},
      {label:'Number of entries',value:U.length+' × '+V.length+' = '+uv.length},
      {label:'A ⊗ B',value:formatMatrix(ab)},
      {label:'Shape of A ⊗ B',value:ab.length+' rows × '+ab[0].length+' columns'},
      ...(compatible?[
        {label:'(A ⊗ B)(u ⊗ v)',value:columnText(multiply(ab,uv))},
        {label:'(Au) ⊗ (Bv)',value:columnText(vectorTensor(multiply(A,U),multiply(B,V)))},
      ]:[{label:'Apply the product to u ⊗ v',value:'For the local action, A needs one column per entry of u, and B one per entry of v.'}]),
    ];
  },
};

const guessValue = runMathLab(mathLab, defaults(mathLab)).find(row => row.label === "u ⊗ v (column, first factor slowest)")?.value;
const guessChoices = ["[10, 14, 15, 21]ᵀ", "[10, 15, 14, 21]ᵀ", "[10, 21]ᵀ"] as const;
export const guess = makeGuess({
  question: "What is the ordered tensor product of the starting u = (2, 3)ᵀ and v = (5, 7)ᵀ?",
  choices: guessChoices,
  answer: guessChoices.findIndex(choice => choice === guessValue),
  why: "With the starting columns, the first block is 2v and the second block is 3v.",
});
