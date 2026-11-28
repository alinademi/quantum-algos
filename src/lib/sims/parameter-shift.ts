import { RY,matVec,ket0,Z } from '../quantum.ts';
import { choice,deg,stateStep,row,details,type Lab } from './gate-lab.ts';
import { expectation } from './algorithm-hamiltonian.ts';
export const lab:Lab={controls:[choice('theta','Angle (degrees)',['0','30','45','90','120','180','270'])],run:v=>{
 const t=deg(v.theta),s=(x:number)=>matVec(RY(x),ket0()),f=(x:number)=>expectation(s(x),Z),p=f(t+Math.PI/2),m=f(t-Math.PI/2);
 return [stateStep('Positive shift','Evaluate Z expectation.',s(t+Math.PI/2),[row('Expectation',p)]),stateStep('Negative shift','Evaluate Z expectation.',s(t-Math.PI/2),[row('Expectation',m)]),details('Derivative','All derivatives are per radian.',[row('Parameter-shift derivative',(p-m)/2),row('Analytic derivative',-Math.sin(t)),row('Central finite difference',(f(t+1e-5)-f(t-1e-5))/2e-5)])].map(step=>({...step,start:'|0⟩ before the selected Y rotation'}));
}};
