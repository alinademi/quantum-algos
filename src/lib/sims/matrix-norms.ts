import { makeGuess } from '../guess.ts';
// Schatten infinity (induced Euclidean operator) and trace (Schatten one) norms.
import { defaults, runMathLab, type MathLab } from './math-lab.ts';
import { g, gadd, formatG, type GMatrix } from './conjugate-transpose.ts';
import { c, matVec, norm2 } from '../quantum.ts';
import { toNumeric, formatApprox } from './spectral-theorem.ts';
import { singularValues, parseSvdMatrix, svd2 } from './svd-polar.ts';

export function matrixNorms(a:GMatrix){
  const singular=singularValues(a);
  return {
    singular,
    operator:singular[0],
    trace:singular.reduce((sum,v)=>sum+v,0),
    rank:singular.filter(x=>x>0).length,
  };
}

const number=(x:number)=>formatApprox(c(x));
export const mathLab:MathLab={
  controls:[
    {key:'a',label:'Matrix A',initial:'3 0; 0 -4',hint:'Use one to three rows and columns, with at most two in the smaller dimension. Integers or complex integers (2-i); spaces between entries, semicolon between rows. Parts from -100 to 100.'},
  ],
  run:({a:text})=>{
    const a=parseSvdMatrix(text),n=matrixNorms(a), square=a.length===a[0].length;
    const rows=[
      {label:'Singular values (approx.)',value:n.singular.map(number).join(', ')},
      {label:'Operator norm (approx.)',value:number(n.operator)},
      {label:'Trace norm (approx.)',value:number(n.trace)},
      {label:'Ordinary trace (exact, if square)',value:square?formatG(a.reduce((sum,r,i)=>gadd(sum,r[i]),g(0n))):'Undefined for a non-square matrix.'},
      {label:'Rank (exact)',value:String(n.rank)},
    ];
    if(a.length===2&&a[0].length===2){
      const v=svd2(a).v.map(row=>row[0]);
      rows.push({label:'A maximizing unit input (approx.)',value:'['+v.map(formatApprox).join(', ')+']ᵀ'},
        {label:'Length of A times that input (approx.)',value:number(Math.sqrt(norm2(matVec(toNumeric(a),v))))});
    }
    rows.push({label:'Precision',value:'Numerical tests use absolute tolerance 10⁻⁸ (runtime-dependent); displayed norms and vectors are approximate.'});
    return rows;
  },
};

const guessValue = runMathLab(mathLab, defaults(mathLab)).find(row => row.label === "Operator norm (approx.)")?.value;
const guessChoices = ["7", "-4", "4"] as const;
export const guess = makeGuess({
  question: "For A = diag(3, −4), what is its operator norm?",
  choices: guessChoices,
  answer: guessChoices.findIndex(choice => choice === guessValue),
  why: "With the diagonal entries 3 and −4, the largest stretching factor is 4, not the signed entry or the sum of singular values.",
});
