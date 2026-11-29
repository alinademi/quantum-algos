import { matVec,RY,ket0 } from '../quantum.ts';
import { choice,stateStep,row,type Lab } from './gate-lab.ts';
export const lab:Lab={controls:[choice('theta','Initial angle (rad)',['0.5','0','1','2',[String(Math.PI),'π']]),choice('rate','Learning rate',['0.1','0.5','1','2.5'])],run:v=>{
 let t=+v.theta,eta=+v.rate;return Array.from({length:13},(_,i)=>{const s=stateStep('Iteration '+i,'Exact expectation and ordinary gradient descent.',matVec(RY(t),ket0()),[row('Angle',t),row('Energy',Math.cos(t)),row('Gradient',-Math.sin(t))]);t+=eta*Math.sin(t);return s;});
}};
