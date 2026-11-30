// Spectral matrix functions for the two-dimensional examples in this lesson.
import { InputError, type MathLab } from './math-lab.ts';
import { multiply, formatMatrix, type GMatrix } from './conjugate-transpose.ts';
import { c, expi, mul, I, X, type C, type Matrix } from '../quantum.ts';
import { parseSpectralMatrix, spectralDecomposition, isHermitian, matrixSum, scaleMatrix, formatApproxMatrix, type Spectrum } from './spectral-theorem.ts';

export function applySpectralFunction(s:Spectrum,f:(z:C)=>C):Matrix {
  const zero=scaleMatrix(c(0),I);
  return s.pieces.reduce((sum,p)=>matrixSum(sum,scaleMatrix(f(p.value),p.projector)),zero);
}

export function matrixFunction(a:GMatrix,f:(z:C)=>C):Matrix {
  const s=spectralDecomposition(a);
  if(!s)throw new InputError('This spectral calculation requires a normal matrix (AA† = A†A).');
  return applySpectralFunction(s,f);
}

export function timeEvolution(h:GMatrix,t:number):Matrix {
  if(!isHermitian(h))throw new InputError('For this time evolution, H must equal its conjugate transpose.');
  if(!Number.isFinite(t)||Math.abs(t)>10)throw new InputError('Enter a time between -10 and 10.');
  // Hermitian eigenvalues are real. Their computed imaginary parts are roundoff.
  return matrixFunction(h,z=>expi(-t*z.re));
}

export function pauliXExponential(theta:number):Matrix {
  if(!Number.isFinite(theta))throw new InputError('The angle must be finite.');
  return matrixSum(scaleMatrix(c(Math.cos(theta)),I),scaleMatrix(c(0,Math.sin(theta)),X));
}

function timeInput(s:string):number {
  const text=s.trim();
  if(text.length>24||!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(text))
    throw new InputError('Enter a decimal number for time.');
  const t=Number(text);
  if(!Number.isFinite(t)||Math.abs(t)>10)throw new InputError('Enter a time between -10 and 10.');
  return t;
}

export const mathLab:MathLab={
  controls:[
    {key:'h',label:'Hermitian matrix H',initial:'0 1; 1 0',hint:'Spaces between entries, semicolon between rows. Whole numbers or real,imaginary pairs (2,-1), with parts between -100 and 100.'},
    {key:'t',label:'Time t (ℏ = 1)',initial:'1',hint:'Use a decimal between -10 and 10; angles in the exponent are in radians.'},
  ],
  run:({h:text,t:time})=>{
    const h=parseSpectralMatrix(text), t=timeInput(time), evolution=timeEvolution(h,t);
    const square=matrixFunction(h,z=>mul(z,z));
    return [
      {label:'H² via eigenvalues (approx.)',value:formatApproxMatrix(square)},
      {label:'H² via matrix multiplication (exact)',value:formatMatrix(multiply(h,h))},
      {label:'e^(−iHt) via eigenvalues (approx.)',value:formatApproxMatrix(evolution)},
      {label:'e^(itX) via eigenvalues (approx.)',value:formatApproxMatrix(matrixFunction(parseSpectralMatrix('0 1;1 0'),z=>expi(t*z.re)))},
      {label:'cos(t)I + i sin(t)X (approx.)',value:formatApproxMatrix(pauliXExponential(t))},
      {label:'Precision',value:'Floating calculations are approximate; checks use absolute tolerance 10⁻⁸ per complex entry.'},
    ];
  },
};
