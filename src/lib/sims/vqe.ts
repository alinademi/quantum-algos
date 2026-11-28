import { RY,matVec,ket0 } from '../quantum.ts';
import { choice,deg,stateStep,row,type Lab } from './gate-lab.ts';
import { expectation,twoTerm } from './algorithm-hamiltonian.ts';
export const lab:Lab={controls:[choice('a','X coefficient',['0.5','-1','0','1','2']),choice('b','Z coefficient',['1','-1','0','2']),choice('theta','Trial angle (degrees)',['0','45','90','135','180','225','270','315'])],run:v=>{
 const a=+v.a,b=+v.b,s=matVec(RY(deg(v.theta)),ket0()),E=expectation(s,twoTerm(a,b)),min=-Math.hypot(a,b);return [stateStep('Trial state','Exact expectation, not a finite-shot estimate.',s,[row('Trial energy',E),row('Exact ground energy',min),row('Variational energy gap',E-min)])];
}};
