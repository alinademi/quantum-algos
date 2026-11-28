import { matVec,ket0,probs } from '../quantum.ts';
import { choice,stateStep,row,type Lab } from './gate-lab.ts';
import { twoEvolution } from './algorithm-hamiltonian.ts';
export const lab:Lab={controls:[choice('J','Hopping J',['1','0','0.5','2']),choice('delta','Detuning Δ',['0','1','2','4']),choice('t','Time',['1','0','0.5','2','3'])],run:v=>{
 const a=-Number(v.J),b=+v.delta/2,t=+v.t,s=matVec(twoEvolution(a,b,t),ket0()),r=Math.hypot(a,b);
 return [stateStep('Two-site wave','Labels 0 and 1 are occupation sites for one particle.',s,[row('Population of site 1',probs(s)[1]),row('Maximum possible transfer',r?(a/r)**2:0),row('Model','Ideal two-site Hamiltonian')])];}};
