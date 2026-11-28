import { choice,distribution,row,type Lab } from './gate-lab.ts';
import { range } from './algorithm-fourier.ts';
import { estimateOdds,decoded } from './algorithm-search.ts';
export const lab:Lab={controls:[choice('p','True probability',['0.1','0.25','0.5','0.8','0','1']),choice('t','Phase bits',['3','4','5','6']),choice('eps','Error tolerance',['0.1','0.05','0.02'])],run:v=>{
 const m=2**+v.t,a=+v.p,p=estimateOdds(a,m),ok=p.reduce((s,x,y)=>s+(Math.abs(decoded(y,m)-a)<=+v.eps+1e-14?x:0),0);
 return [distribution('Decode each phase sample','Labels show the phase bin and probability estimate. The estimate is random.',range(m).map(y=>y+' → '+decoded(y,m).toFixed(4)),p,[row('Actual probability',a),row('Chance within tolerance',ok),row('Controlled Grover applications',m-1)])];}};
