import { c,matVec,ket0 } from '../quantum.ts';
import { choice,op,sequence,row,type Lab } from './gate-lab.ts';
export const lab:Lab={controls:[choice('x','Encoded eigenvalue',['0.5','-1','-0.5','0','1']),choice('d','Walk steps',['2','1','3','4','5'])],run:v=>{
 const x=+v.x,d=+v.d,s=Math.sqrt(1-x*x),w=[[c(x),c(s)],[c(-s),c(x)]],steps=sequence(ket0(),Array.from({length:d},()=>op('Signal walk',w,0)),'The helper returns with amplitude cos(d arccos x).','|0⟩');steps.at(-1)!.rows=[row('Eigenphase angle in radians',Math.acos(x)),row('Return amplitude',steps.at(-1)!.state![0].re),row('Encoded eigenvalue',x)];return steps;}};
