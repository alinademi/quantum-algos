import { c,probs } from '../quantum.ts';
import { choice,stateStep,deg,row,type Lab } from './gate-lab.ts';
export const lab:Lab={controls:[choice('theta','Trial direction (degrees)',['0','30','45','60','90'])],run:v=>{
 const t=deg(v.theta),s=[c(Math.cos(t)),c(0),c(Math.sin(t)),c(0)],r=[c(0),c(1),c(0),c(0)],e=2*probs(s)[2];return [stateStep('First trial vector','Superposition of the ground state and energy-2 state.',s,[row('Energy',e)]),stateStep('Second trial vector','Orthogonal energy-1 eigenstate. The projected Hamiltonian is diagonal.',r,[row('Lowest Ritz energy',Math.min(e,1)),row('Second Ritz energy',Math.max(e,1)),row('Exact ground energy',0)])].map((step,i)=>({...step,start:'trial vector '+(i+1)}));
}};
