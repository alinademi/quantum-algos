import { makeGuess } from '../guess.ts';
// Two-by-two normal matrices with Gaussian integer entries. Normality is exact;
// eigenvalues, projectors and normalized eigenvectors use bounded floating arithmetic.
import { defaults, runMathLab, InputError, type MathLab } from './math-lab.ts';
import { adjoint, multiply, parseGaussianMatrix, formatMatrix, type GMatrix } from './conjugate-transpose.ts';
import { c, add, sub, mul, scale, conj, abs, matMul, dagger, I, type C, type Matrix } from '../quantum.ts';

export const spectralTolerance=1e-8;
export const checkErrorText=(error:number)=>{
  const passes = error <= spectralTolerance;
  // Keep the readout on the same side of the limit as the unrounded value.
  let scientific = error.toExponential(2);
  if ((Number(scientific) <= spectralTolerance) !== passes) scientific = error.toExponential();
  const rounded = Number(scientific) !== error;
  const [mantissa, exponent] = scientific.split('e');
  const superscript = String(Number(exponent)).replace(/[-0-9]/g, x => x === '-' ? '⁻' : '⁰¹²³⁴⁵⁶⁷⁸⁹'[Number(x)]);
  const value = error === 0 ? '0' : (rounded ? '≈ ' : '') + Number(mantissa) +
    (Number(exponent) === 0 ? '' : ' × 10' + superscript);
  return value+' (≤ 10⁻⁸: '+(passes?'Yes':'No')+')';
};

function checkShape(a:GMatrix,label="Matrix A"):void {
  if(a.length!==2 || a.some(r=>r.length!==2)) throw new InputError(label+': enter a 2 by 2 matrix.');
  if(a.flat().some(z=>z.re < -100n || z.re > 100n || z.im < -100n || z.im > 100n))
    throw new InputError(label+': keep each real and imaginary part between -100 and 100.');
}
export function parseSpectralMatrix(text:string,label="Matrix A"):GMatrix {
  const a=parseGaussianMatrix(text,label);
  checkShape(a,label);
  return a;
}
const same=(a:GMatrix,b:GMatrix):boolean=>a.every((row,i)=>row.every((z,j)=>z.re===b[i][j].re&&z.im===b[i][j].im));
export function isNormal(a:GMatrix):boolean {
  checkShape(a);
  return same(multiply(a,adjoint(a)),multiply(adjoint(a),a));
}
export function isHermitian(a:GMatrix):boolean {
  checkShape(a);
  return same(a,adjoint(a));
}

export const toNumeric=(a:GMatrix):Matrix=>a.map(row=>row.map(z=>c(Number(z.re),Number(z.im))));
export const matrixSum=(a:Matrix,b:Matrix):Matrix=>a.map((row,i)=>row.map((z,j)=>add(z,b[i][j])));
export const matrixDifference=(a:Matrix,b:Matrix):Matrix=>a.map((row,i)=>row.map((z,j)=>sub(z,b[i][j])));
export const scaleMatrix=(s:C,a:Matrix):Matrix=>a.map(row=>row.map(z=>mul(s,z)));
const diag=(a:C,b:C):Matrix=>[[a,c(0)],[c(0),b]];
export const matrixGap=(a:Matrix,b:Matrix):number=>Math.max(...a.flatMap((row,i)=>row.map((z,j)=>abs(sub(z,b[i][j])))));
const reciprocal=(z:C):C=>{
  const d=z.re*z.re+z.im*z.im;
  if(d===0) throw new Error('Zero eigenvalue gap.');
  return c(z.re/d,-z.im/d);
};
const root=(z:C):C=>{
  const r=Math.sqrt(Math.hypot(z.re,z.im)), arg=Math.atan2(z.im,z.re)/2;
  return c(r*Math.cos(arg),r*Math.sin(arg));
};
function eigenvector(p:Matrix):C[] {
  const columns=dagger(p).map(row=>row.map(conj));
  const norms=columns.map(v=>Math.hypot(...v.flatMap(z=>[z.re,z.im])));
  const j=norms[0]>=norms[1]?0:1;
  return columns[j].map(z=>scale(z,1/norms[j]));
}
export type SpectralPiece={value:C;projector:Matrix};
export type Spectrum={u:Matrix;d:Matrix;pieces:SpectralPiece[]};

export function spectralDecomposition(a:GMatrix):Spectrum|null {
  if(!isNormal(a)) return null;
  const m=toNumeric(a), [[w,x],[y,z]]=m;
  // For a normal matrix a repeated eigenvalue means the matrix is scalar.
  if(a[0][1].re===0n&&a[0][1].im===0n&&a[1][0].re===0n&&a[1][0].im===0n&&
    a[0][0].re===a[1][1].re&&a[0][0].im===a[1][1].im)
    return {u:I,d:diag(w,w),pieces:[{value:w,projector:I}]};

  const mid=scale(add(w,z),0.5), diff=scale(sub(w,z),0.5);
  const r=root(add(mul(diff,diff),mul(x,y)));
  const first=add(mid,r), second=sub(mid,r), invGap=reciprocal(sub(first,second));
  const p=scaleMatrix(invGap,matrixDifference(m,scaleMatrix(second,I)));
  const q=scaleMatrix(scale(invGap,-1),matrixDifference(m,scaleMatrix(first,I)));
  const v=eigenvector(p), u=eigenvector(q);
  return {u:[[v[0],u[0]],[v[1],u[1]]],d:diag(first,second),pieces:[{value:first,projector:p},{value:second,projector:q}]};
}

export function fromSpectrum(s:Spectrum):Matrix {
  return s.pieces.reduce((sum,p)=>matrixSum(sum,scaleMatrix(p.value,p.projector)),diag(c(0),c(0)));
}
const rounded=(x:number)=>Number(x.toFixed(9));
export function formatApprox(z:C):string {
  const re=rounded(z.re),im=rounded(z.im);
  if(im===0)return String(re);
  const tail=(Math.abs(im)===1?'':String(Math.abs(im)))+'i';
  return re===0?(im<0?'-':'')+tail:re+(im<0?' - ':' + ')+tail;
}
export const formatApproxMatrix=(a:Matrix):string=>a.map(row=>'['+row.map(formatApprox).join(', ')+']').join(' ');

export const mathLab:MathLab={
  controls:[
    {key:'a',label:'Matrix A',initial:'0 1; 1 0',hint:'Spaces between entries, semicolon between rows. Enter integers or complex integers (2-i). Each part must be between -100 and 100.'},
  ],
  run:({a:text})=>{
    const a=parseSpectralMatrix(text), ah=adjoint(a), s=spectralDecomposition(a);
    const rows=[
      {label:'AA† (exact)',value:formatMatrix(multiply(a,ah))},
      {label:'A†A (exact)',value:formatMatrix(multiply(ah,a))},
      {label:'Normal?',value:s?'Yes: the products agree.':'No: a unitary diagonalization is impossible.'},
    ];
    if(!s) return rows;
    s.pieces.forEach((p,j)=>{
      rows.push({label:'Eigenvalue '+(j+1)+' (approx.)',value:formatApprox(p.value)},
        {label:'Projector '+(j+1)+' (approx.)',value:formatApproxMatrix(p.projector)});
    });
    const rebuilt=fromSpectrum(s), diagonal=matMul(dagger(s.u),matMul(toNumeric(a),s.u));
    return [...rows,
      {label:'U (columns are eigenvectors, approx.)',value:formatApproxMatrix(s.u)},
      {label:'D (diagonal, approx.)',value:formatApproxMatrix(s.d)},
      {label:'Rebuilt A from weighted projectors (approx.)',value:formatApproxMatrix(rebuilt)},
      {label:'U†AU (approx.)',value:formatApproxMatrix(diagonal)},
      {label:'max |rebuilt − A|',value:checkErrorText(matrixGap(rebuilt,toNumeric(a)))},
      {label:'max |U†AU − D|',value:checkErrorText(matrixGap(diagonal,s.d))},
      {label:'Precision',value:'Normality is exact; numerical checks use absolute tolerance 10⁻⁸ per complex entry.'},
    ];
  },
};

const guessValue = runMathLab(mathLab, defaults(mathLab)).find(row => row.label === "D (diagonal, approx.)")?.value;
const guessChoices = ["[0, 0] [0, 0]", "[1, 0] [0, -1]", "[1, 0] [0, 1]"] as const;
export const guess = makeGuess({
  question: "What is the diagonal matrix D in the displayed spectral decomposition of the starting X matrix?",
  choices: guessChoices,
  answer: guessChoices.findIndex(choice => choice === guessValue),
  why: "Starting with X, its symmetric and antisymmetric eigenvectors have eigenvalues +1 and −1 respectively.",
});
