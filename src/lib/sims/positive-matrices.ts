import { makeGuess } from '../guess.ts';
// Exact positive-semidefinite test and quadratic forms for 2 by 2 Gaussian integer matrices.
import { defaults, runMathLab, InputError, type MathLab } from './math-lab.ts';
import { g, adjoint, multiply, parseGaussianMatrix, formatMatrix, formatG, type G, type GMatrix } from './conjugate-transpose.ts';
import { matMul, dagger } from '../quantum.ts';
import { parseSpectralMatrix, spectralDecomposition, formatApprox, matrixGap, toNumeric, checkErrorText } from './spectral-theorem.ts';

function shape2(a:GMatrix):void {
  if(a.length!==2||a.some(r=>r.length!==2))throw new InputError('Enter a 2 by 2 matrix.');
}
export function positiveStatus(a:GMatrix){
  shape2(a);
  const [[w,z],[y,v]]=a;
  const hermitian=w.im===0n&&v.im===0n&&z.re===y.re&&z.im===-y.im;
  if(!hermitian)return {hermitian,determinant:null,psd:false,pd:false};
  const determinant=w.re*v.re-z.re*z.re-z.im*z.im;
  return {
    hermitian,determinant,
    psd:w.re>=0n&&v.re>=0n&&determinant>=0n,
    pd:w.re>0n&&v.re>0n&&determinant>0n,
  };
}
export function quadraticForm(a:GMatrix,v:G[]):G{
  shape2(a);
  if(v.length!==2)throw new InputError('Enter a vector with two entries.');
  const column=v.map(z=>[z]);
  return multiply(adjoint(column),multiply(a,column))[0][0];
}
export function complement(a:GMatrix):GMatrix{
  shape2(a);
  return a.map((row,i)=>row.map((z,j)=>g((i===j?1n:0n)-z.re,-z.im)));
}
export const isEffect=(a:GMatrix):boolean=>positiveStatus(a).psd&&positiveStatus(complement(a)).psd;

export const mathLab:MathLab={
  controls:[
    {key:'a',label:'Matrix A',initial:'1 -1; -1 1',hint:'Spaces between entries, semicolon between rows. Integers or complex integers (2-i), each part between -100 and 100.'},
    {key:'v',label:'Test vector v',initial:'1 -1',hint:'Two complex integer entries separated by a space.'},
  ],
  run:({a:text,v:vec})=>{
    const a=parseSpectralMatrix(text), row=parseGaussianMatrix(vec, "Test vector v");
    if(row.length!==1||row[0].length!==2)throw new InputError('Enter two entries for the test vector, separated by a space.');
    const result=positiveStatus(a), form=quadraticForm(a,row[0]);
    const rows=[
      {label:'Hermitian?',value:result.hermitian?'Yes':'No: not positive semidefinite.'},
      {label:'v†Av (exact)',value:formatG(form)},
      {label:'Positive semidefinite?',value:result.psd?'Yes':'No'},
      {label:'Positive definite?',value:result.pd?'Yes':'No'},
    ];
    if(result.hermitian){
      const s=spectralDecomposition(a)!;
      const values=[s.d[0][0],s.d[1][1]].map(formatApprox);
      const diagonal=matMul(dagger(s.u),matMul(toNumeric(a),s.u));
      const trace=a[0][0].re+a[1][1].re;
      rows.push(
        {label:'Diagonal entries (exact)',value:a[0][0].re+', '+a[1][1].re},
        {label:'Determinant (exact)',value:String(result.determinant)},
        {label:'Eigenvalues (approx.)',value:values.join(', ')},
        {label:'Density matrix A / trace(A)',value:result.psd&&trace>0n?formatMatrix(a)+' / '+trace:'Requires a nonzero positive semidefinite A.'},
        {label:'Can A be one of two measurement effects?',value:isEffect(a)?'Yes: A and I − A are both positive semidefinite.':'No: A and I − A must both be positive semidefinite.'},
        {label:'max |U†AU − D|',value:checkErrorText(matrixGap(diagonal,s.d))},
        {label:'Precision',value:'The positivity tests and quadratic form are exact; eigenvalues are approximate; numerical checks use absolute tolerance 10⁻⁸ (runtime-dependent).'},
      );
    }
    return rows;
  },
};

const guessValue = runMathLab(mathLab, defaults(mathLab)).find(row => row.label === "Positive definite?")?.value;
const guessChoices = ["No", "Yes"] as const;
export const guess = makeGuess({
  question: "Is the starting matrix with diagonal 1 and off-diagonal −1 positive definite?",
  choices: guessChoices,
  answer: guessChoices.findIndex(choice => choice === guessValue),
  why: "For the starting A, the nonzero vector (1, 1)ᵀ is in its kernel, so A is positive semidefinite but not positive definite.",
});
