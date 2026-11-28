import { c,probs } from '../quantum.ts';
import { choice,distribution,row,type Lab } from './gate-lab.ts';
import { evolve,vertex } from './algorithm-walks.ts';
import { range } from './algorithm-fourier.ts';
export const lab:Lab={controls:[choice('d','Tree depth',['2','3','4','5']),choice('time','Time',['2','0','1','3','4','6','8'])],run:v=>{
 const d=+v.d,n=2*d+2,sizes=range(n).map(i=>2**Math.min(i,n-1-i)),h=range(n).map(i=>range(n).map(j=>c(Math.abs(i-j)===1?(Math.min(i,j)===d?2:Math.SQRT2):0))),p=probs(evolve(h,vertex(n,0),+v.time));
 return [distribution('Column probabilities','Each coordinate is the uniform column state, not an individual vertex.',range(n).map(i=>'Column '+i+' ('+sizes[i]+' vertices)'),p,[row('Exit probability',p[n-1]),row('Total vertices',sizes.reduce((a,b)=>a+b,0)),row('Reduced dimension',n)])];}};
