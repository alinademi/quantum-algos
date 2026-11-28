import { c,normalize,probs } from '../quantum.ts';
import { choice,stateStep,row,type Lab } from './gate-lab.ts';
export const lab:Lab={controls:[choice('p','Initial ground weight',['0.25','0','0.5','0.75','1']),choice('tau','Final imaginary time',['0','0.5','1','2','4'])],run:v=>{
 const p=+v.p;return Array.from({length:5},(_,i)=>{const t=+v.tau*i/4,s=normalize([c(Math.sqrt(p)),c(Math.sqrt(1-p)*Math.exp(-t))]);return stateStep('Imaginary time '+t,'Direct normalized nonunitary filter, not a unitary gate.',s,[row('Energy',probs(s)[1])]);});
}};
