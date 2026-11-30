import { makeGuess } from '../guess.ts';
// Bounded Gaussian integer inputs. The Gram matrix and its determinant are exact,
// while singular values and vectors use floating arithmetic with stated tolerance.
import { defaults, runMathLab, InputError, type MathLab } from './math-lab.ts';
import { g, adjoint, multiply, parseGaussianMatrix, type GMatrix } from './conjugate-transpose.ts';
import { c, conj, scale, mul, inner, matMul, matVec, dagger, abs, I, type C, type Matrix } from '../quantum.ts';
import { toNumeric, formatApprox, formatApproxMatrix } from './spectral-theorem.ts';

export const svdTolerance=1e-8;
function checkShape(a:GMatrix):[number,number]{
  const m=a.length,n=a[0]?.length??0;
  if(m<1||n<1||m>3||n>3||a.some(row=>row.length!==n)||Math.min(m,n)>2)
    throw new InputError('Use one to three rows and columns, with at most two in the smaller dimension.');
  if(a.flat().some(z=>z.re < -100n||z.re > 100n||z.im < -100n||z.im > 100n))
    throw new InputError('Keep each real and imaginary part between -100 and 100.');
  return [m,n];
}
export function parseSvdMatrix(text:string):GMatrix{
  const a=parseGaussianMatrix(text, "Matrix A");
  checkShape(a);
  return a;
}

function gramValues(gram:GMatrix):[number,number]{
  const a=gram[0][0].re,b=gram[1][1].re,z=gram[0][1];
  const det=a*b-z.re*z.re-z.im*z.im;
  if(det<0n) throw new Error('The Gram matrix must be positive semidefinite.');
  const high=(Number(a)+Number(b))/2+Math.hypot((Number(a)-Number(b))/2,Number(z.re),Number(z.im));
  const first=Math.sqrt(high);
  // Avoid cancellation in the small eigenvalue: σ₁σ₂ = √det(Gram).
  if(first===0)return [0,0];
  if(a===b&&z.re===0n&&z.im===0n)return [first,first];
  return [first,Math.sqrt(Number(det))/first];
}

/** All singular values, including zeros, for the supported rectangular matrices. */
export function singularValues(a:GMatrix):number[]{
  const [m,n]=checkShape(a), ah=adjoint(a);
  if(Math.min(m,n)===1){
    const gram=n===1?multiply(ah,a):multiply(a,ah);
    return [Math.sqrt(Number(gram[0][0].re))];
  }
  const gram=n===2?multiply(ah,a):multiply(a,ah);
  return gramValues(gram);
}

const length=(v:C[])=>Math.hypot(...v.flatMap(x=>[x.re,x.im]));
function normalized(v:C[]):C[]{
  const n=length(v);
  if(n===0)throw new Error('Cannot normalize a zero vector.');
  return v.map(z=>scale(z,1/n));
}
const perpendicular=(v:C[]):C[]=>[scale(conj(v[1]),-1),conj(v[0])];
const columns=(v:C[],w:C[]):Matrix=>[[v[0],w[0]],[v[1],w[1]]];
const diagonal=(a:number,b:number):Matrix=>[[c(a),c(0)],[c(0),c(b)]];

function principalVector(gram:GMatrix,s1:number):C[]{
  const a=Number(gram[0][0].re),b=Number(gram[1][1].re),z=c(Number(gram[0][1].re),Number(gram[0][1].im));
  if(z.re===0&&z.im===0)return a>=b?[c(1),c(0)]:[c(0),c(1)];
  const lambda=s1*s1;
  const left=[z,c(lambda-a)],right=[c(lambda-b),conj(z)];
  // At least one of these eigenvector formulas is well conditioned.
  return normalized(length(left)>=length(right)?left:right);
}

export function svd2(a:GMatrix){
  const [m,n]=checkShape(a);
  if(m!==2||n!==2)throw new InputError('This decomposition calculator needs a 2 by 2 matrix.');
  const gram=multiply(adjoint(a),a),[first,second]=gramValues(gram), sigma=diagonal(first,second);
  const rank=Number(first>0)+Number(second>0), v1=principalVector(gram,first);
  const v2=perpendicular(v1),v=columns(v1,v2);
  const numeric=toNumeric(a);
  const u1=rank===0?[c(1),c(0)]:normalized(matVec(numeric,v1));
  let u2=perpendicular(u1);
  if(second>0){
    // Align the phase of the orthogonal complement with A v₂. This avoids
    // amplifying numerical error when normalizing by a tiny singular value.
    const alignment=inner(u2,matVec(numeric,v2));
    const magnitude=abs(alignment);
    if(magnitude===0)throw new Error('Could not align the second singular vector.');
    u2=u2.map(x=>mul(scale(alignment,1/magnitude),x));
  }
  const u=columns(u1,u2),vh=dagger(v);
  const p=matMul(v,matMul(sigma,vh));
  const support=diagonal(Number(first>0),Number(second>0));
  const w=matMul(u,matMul(support,vh)); // canonical polar factor; zero on the kernel
  return {u,v,sigma,values:[first,second],rank,p,w};
}

const numbers=(v:readonly number[])=>v.map(x=>formatApprox(c(x))).join(', ');
export const mathLab:MathLab={
  controls:[
    {key:'a',label:'Matrix A',initial:'0 2; 0 0',hint:'Enter 2 by 2 integers or complex integers (2-i); spaces between entries, semicolon between rows. Parts from -100 to 100.'},
  ],
  run:({a:text})=>{
    const a=parseSvdMatrix(text),s=svd2(a),vh=dagger(s.v);
    return [
      {label:'Singular values (approx.)',value:numbers(s.values)},
      {label:'Rank (exact)',value:String(s.rank)},
      {label:'U (approx.)',value:formatApproxMatrix(s.u)},
      {label:'Σ (approx.)',value:formatApproxMatrix(s.sigma)},
      {label:'V† (approx.)',value:formatApproxMatrix(vh)},
      {label:'UΣV† (approx.)',value:formatApproxMatrix(matMul(s.u,matMul(s.sigma,vh)))},
      {label:'Positive polar factor P (approx.)',value:formatApproxMatrix(s.p)},
      {label:'Canonical partial isometry W (approx.)',value:formatApproxMatrix(s.w)},
      {label:'WP (approx.)',value:formatApproxMatrix(matMul(s.w,s.p))},
      {label:'Precision',value:'Rank is exact; numerical tests use absolute tolerance 10⁻⁸ per complex entry or singular value (runtime-dependent).'},
    ];
  },
};

const guessValue = runMathLab(mathLab, defaults(mathLab)).find(row => row.label === "Singular values (approx.)")?.value;
const guessChoices = ["4, 0", "2, 0", "0, 0"] as const;
export const guess = makeGuess({
  question: "What are the singular values of the starting matrix with only A₁₂ = 2 nonzero?",
  choices: guessChoices,
  answer: guessChoices.findIndex(choice => choice === guessValue),
  why: "With the starting A, A†A has eigenvalues 4 and 0; taking square roots gives singular values 2 and 0.",
});
