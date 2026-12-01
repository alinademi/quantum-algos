import { c,probs } from '../quantum.ts';
import { choice,distribution,row,type Lab } from './gate-lab.ts';
import { evolve,vertex } from './algorithm-walks.ts';
import { makeGuess } from '../guess.ts';
import { range } from './algorithm-fourier.ts';
export const lab:Lab={controls:[choice('d','Tree depth',['2','3','4','5']),choice('time','Time',['2','0','1','3','4','6','8'])],run:v=>{
 const d=+v.d,t=+v.time;if(![2,3,4,5].includes(d)||!Number.isFinite(t)||t<0)throw new RangeError('invalid tree depth or time');
 const n=2*d+2,sizes=range(n).map(i=>2**Math.min(i,n-1-i)),h=range(n).map(i=>range(n).map(j=>c(Math.abs(i-j)===1?(Math.min(i,j)===d?2:Math.SQRT2):0))),p=probs(evolve(h,vertex(n,0),t));
 return [distribution('Column probabilities','Each coordinate is the uniform column state, not an individual vertex.',range(n).map(i=>'Column '+i+' ('+sizes[i]+' vertices)'),p,[row('Exit probability',p[n-1]),row('Total vertices',sizes.reduce((a,b)=>a+b,0)),row('Reduced dimension',n)])];}};

export const guess=makeGuess({question:'At depth 3, how many uniform columns are used for this walk?',choices:['8 columns','15 columns','30 columns'],answer:[8,15,30].indexOf(lab.run({d:'3',time:'0'})[0].distribution!.p.length),why:'Choose depth 3. The display has four levels on each tree, even though the full graph has 30 vertices.'});
