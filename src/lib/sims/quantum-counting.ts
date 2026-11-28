import { choice,distribution,row,type Lab } from './gate-lab.ts';
import { range } from './algorithm-fourier.ts';
import { estimateOdds,decoded } from './algorithm-search.ts';
export const lab:Lab={controls:[choice('M','Marked items out of 16',['1','2','4','7','0','16']),choice('t','Phase bits',['3','4','5'])],run:v=>{
 const m=2**+v.t,p=estimateOdds(+v.M/16,m);return [distribution('Phase-estimation outputs','Either eigenphase sign gives the same decoded count. Each label is y → estimated M.',range(m).map(y=>y+' → '+(16*decoded(y,m)).toFixed(3)),p,[row('Actual count',+v.M),row('Phase bins',m),row('Controlled Grover applications',m-1)])];}};
