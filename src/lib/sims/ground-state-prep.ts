import { c } from '../quantum.ts';
import { choice,distribution,stateStep,row,type Lab } from './gate-lab.ts';
export const lab:Lab={controls:[choice('p','Initial ground weight',['0.1','0','0.5','1']),choice('gap','Energy gap',['1','0.25','2']),choice('beta','Filter strength',['1','0','2','4'])],run:v=>{
 const p=+v.p,w=(1-p)*Math.exp(-2*+v.gap*+v.beta),s=p+w,q=p/s;return [distribution('Filter flag','Norm of the filtered vector determines the success probability.', ['Accepted','Rejected'],[s,1-s],[row('Initial ground weight',p)]),stateStep('Accepted normalized state','Basis 0 means ground, 1 means excited.',[c(Math.sqrt(q)),c(Math.sqrt(1-q))],[row('Conditional ground weight',q)],{outcome:'filter accepted',p:s})].map(step=>({...step,start:'initial state with ground probability '+p}));}};
