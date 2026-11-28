import { choice,distribution,row,type Lab } from './gate-lab.ts';
import { range } from './algorithm-fourier.ts';
import { estimateOdds,decoded } from './algorithm-search.ts';
export const lab:Lab={controls:[choice('a','First payoff',['0.25','0','0.5','1']),choice('b','Second payoff',['0.75','0','0.5','1']),choice('m','Phase grid',['4','8','16','32'])],run:v=>{
 const a=+v.a,b=+v.b,M=+v.m,p=(a+b)/2;return [distribution('Classical sampling','Two equiprobable input cases.',['first','second'],[.5,.5],[row('Exact mean',p),row('Classical standard error at M samples',Math.abs(a-b)/(2*Math.sqrt(M)))]),distribution('Amplitude-estimation phase outcomes','Each integer y decodes to sin²(πy/M); identical estimates can come from distinct phase outcomes.',range(M).map(y=>y+': '+decoded(y,M).toFixed(4)),estimateOdds(p,M),[row('Exact encoded mean',p),row('Controlled Grover calls',M-1)])];
}};
