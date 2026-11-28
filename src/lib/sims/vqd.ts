import { RY,matVec,ket0,probs } from '../quantum.ts';
import { choice,deg,stateStep,row,type Lab } from './gate-lab.ts';
export const lab:Lab={controls:[choice('beta','Penalty',['0','1','2','3','5']),choice('theta','Trial angle (degrees)',['0','45','90','135','180'])],run:v=>{
 const b=+v.beta,s=matVec(RY(deg(v.theta)),ket0()),p=probs(s)[0],E=1-2*p;return [stateStep('Deflated trial state','The physical energy and the overlap-penalized cost are different quantities.',s,[row('Physical energy',E),row('Ground overlap squared',p),row('Deflated objective',E+b*p),row('Minimum possible objective',Math.min(1,b-1))])];
}};
