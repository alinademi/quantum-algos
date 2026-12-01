import { makeGuess } from '../guess.ts';
import { c,X,Z,add,scale,matVec,fromBloch,inner,abs2,type State,type Matrix } from '../quantum.ts';
import { choice,stateStep,row,phaseRotation,type Lab } from './gate-lab.ts';
// H(s) = −(1−s)X − sZ; ħ = 1. Midpoint products of exact constant-H evolutions.
function validatePath(time:number,steps:number){
 if(!Number.isFinite(time)||time<0)throw Error('Expected finite nonnegative time');
 if(!Number.isSafeInteger(steps)||steps<10||steps%10!==0)throw Error('Expected a positive step count divisible by 10');
}
function validateGap(gap:number){if(!Number.isFinite(gap)||gap<=0)throw Error('Expected positive finite gap');}
export function evolution(time:number,steps=1000){
 validatePath(time,steps);
 let psi=fromBloch(Math.PI/2,0);const snapshots=[{s:0,psi}];
 for(let j=0;j<steps;j++){const s=(j+.5)/steps,x=1-s,z=s,r=Math.hypot(x,z),p=X.map((row,i)=>row.map((v,k)=>scale(add(scale(v,x),scale(Z[i][k],z)),1/r)));psi=matVec(phaseRotation(p,-r*time/steps),psi);if((j+1)%(steps/10)===0)snapshots.push({s:(j+1)/steps,psi})}
 return snapshots;
}
export const path=(time:number,steps=1000)=>evolution(time,steps).map(({s,psi})=>({s,psi,gap:2*Math.hypot(1-s,s),ground:abs2(inner(fromBloch(Math.atan2(1-s,s),0),psi))}));
export const lab:Lab={
 controls:[choice('time','Total evolution time (ħ = 1)',['1','5','20','50','100'])],
 run:v=>{const coarse=path(+v.time),fine=path(+v.time,2000);return coarse.map(({s,psi,gap,ground},i)=>({...stateStep('s = '+s.toFixed(1),'Instantaneous ground state points along ((1−s),0,s). Midpoint integration (1000 steps).',psi,[row('Instantaneous energy gap',gap),row('Ground-state probability',ground),row('Minimum gap',Math.SQRT2),row('Rough adiabatic time scale',Math.SQRT2/2),row('Probability change on doubling steps (not an error bound)',Math.abs(ground-fine[i].ground))]),start:'|+⟩'}));}
};

// H(s) = (2s−1) Z − g X. The minimum gap is 2g.
// Exact ground eigenstates point along (g, 0, 1−2s).
export const avoidedGround=(s:number,gap:number)=>{validateGap(gap);if(!Number.isFinite(s)||s<0||s>1)throw Error('Expected s in [0,1]');return fromBloch(Math.atan2(gap/2,1-2*s),0);};
export const avoidedSteps=(time:number)=>{if(!Number.isFinite(time)||time<0)throw Error('Expected finite nonnegative time');return Math.max(2000,Math.ceil(time*40/10)*10);};
export function avoidedPath(time:number,gap:number,steps=avoidedSteps(time)){
 validatePath(time,steps);validateGap(gap);
 const g=gap/2;let psi=avoidedGround(0,gap);
 const result=[{s:0,psi,gap:2*Math.hypot(g,1),ground:1}];
 for(let j=0;j<steps;j++){
  const s=(j+.5)/steps,z=2*s-1,r=Math.hypot(g,z);
  const p=Z.map((row,i)=>row.map((v,k)=>scale(add(scale(v,z),scale(X[i][k],-g)),1/r)));
  psi=matVec(phaseRotation(p,r*time/steps),psi);
  if((j+1)%(steps/10)===0){
   const s=(j+1)/steps;
   result.push({s,psi,gap:2*Math.hypot(g,2*s-1),ground:abs2(inner(avoidedGround(s,gap),psi))});
  }
 }
 return result;
}
export const adiabaticScale=(gap:number)=>{validateGap(gap);return 2/gap**2;};

const ratio=adiabaticScale(.5)/adiabaticScale(1);
export const avoidedGuess=makeGuess({question:'Halve the minimum gap from 1 to 0.5. How much larger is the rough time scale?',choices:['2 times','4 times','Same'],answer:[2,4,1].indexOf(ratio),why:'Select each gap. The displayed rough scale is proportional to the inverse square of the gap; this does not guarantee a particular success probability.'});
const final5=path(5).at(-1)!.ground;
const earlier5=Math.min(...path(5).slice(0,-1).map(x=>x.ground));
export const guess=makeGuess({question:'At T = 5, does the state remain at its final ground-state probability throughout?',choices:['Yes, never dips','No, it dips before recovering'],answer:earlier5<final5-1e-3?1:0,why:'Choose time 5. The intermediate ground-state probability dips, then interference brings it close to one at the end.'});
