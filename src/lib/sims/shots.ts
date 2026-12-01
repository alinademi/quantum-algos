import { fromBloch, sample, basis } from '../quantum.ts';
import { makeGuess } from '../guess.ts';
import { choice, deg, stateStep, row, type Lab } from './gate-lab.ts';
export const stderr=(p:number,n:number)=>{
 if(!Number.isFinite(p)||p<0||p>1||!Number.isSafeInteger(n)||n<1) throw new RangeError('Expected a probability in [0,1] and a positive integer shot count');
 return Math.sqrt(p*(1-p)/n);
};
export const shotSizes=[100,400,1600,6400];
export const shotAngles=['90','30','60','120','0','180'];
function preparation(angle:number){
 if(!Number.isFinite(angle)) throw new RangeError('Expected a finite preparation angle');
 const reduced=angle%360,t=deg(reduced);
 // At mathematically deterministic settings, remove trigonometric roundoff
 // without suppressing genuinely small nonzero probabilities.
 const a=Math.abs(reduced);
 const p=a===0?0:a===180?1:a===90||a===270?.5:a===60||a===300?.25:a===120||a===240?.75:Math.sin(t/2)**2;
 return {p,t,reduced};
}
export const lab: Lab = {
  controls:[choice('angle','RY angle from |0⟩ (degrees)',shotAngles)],
  run:v=>{const {t,p,reduced}=preparation(Number(v.angle));const state=reduced===0?basis(1,0):Math.abs(reduced)===180?basis(1,1):fromBloch(t,0);return [stateStep('Prepared copies','Each shot: start at |0⟩, RY(θ), measure. The predicted standard error is for the fraction of ones.',state,[row('Probability of 1',p),...shotSizes.map(n=>row('Standard error at '+n+' shots',stderr(p,n)))])]}
};

export function shotStudy(angle:number,rand:()=>number,batches=64){
 const {p}=preparation(angle);
 if(!Number.isSafeInteger(batches)||batches<1)throw new RangeError('Expected a positive integer batch count');
 return shotSizes.map(n=>{
  const counts=Array.from({length:batches},()=>sample([1-p,p],n,rand)[1]);
  return {n,p,ones:counts[0],error:Math.sqrt(counts.reduce((sum,k)=>sum+(k/n-p)**2,0)/batches),predicted:stderr(p,n),batches,fractions:counts.map(k=>k/n)};
 });
}

const halfRatio=stderr(.5,shotSizes[1])/stderr(.5,shotSizes[0]);
export const guess=makeGuess({question:'At p = 0.5, how does the predicted standard error change from 100 to 400 shots?',choices:['Half as large','Four times smaller','No change'],answer:Math.abs(halfRatio-.5)<1e-12?0:halfRatio<.3?1:2,why:'The variance falls by a factor of four, so its square root falls by a factor of two.'});
