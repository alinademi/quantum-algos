import { choice,distribution,row,type Lab } from './gate-lab.ts';
import { range } from './algorithm-fourier.ts';
import { estimateOdds,decoded } from './algorithm-search.ts';

// Smallest absolute-error radius that contains at least 81% of the ideal outcomes.
function radius(errors:number[],p:number[]){
 const ordered=errors.map((error,i)=>({error,p:p[i]})).sort((a,b)=>a.error-b.error);
 let mass=0;
 for(const outcome of ordered){mass+=outcome.p;if(mass>=.81-1e-14)return outcome.error;}
 return ordered.at(-1)!.error;
}
export const lab:Lab={controls:[choice('a','First payoff',['0','0.25','0.5','1']),choice('b','Second payoff',['0.5','0.75','0','1']),choice('m','Phase grid',['4','8','16','32','64','128','256'])],run:v=>{
 const a=+v.a,b=+v.b,M=+v.m,p=(a+b)/2;
 // Exact binomial distribution for the mean of M independent equiprobable payoff draws.
 const binomial=[2**(-M)];for(let k=1;k<=M;k++)binomial.push(binomial[k-1]*(M-k+1)/k);
 const classical=radius(binomial.map((_,k)=>Math.abs((a*(M-k)+b*k)/M-p)),binomial);
 const odds=estimateOdds(p,M),estimates=range(M).map(y=>decoded(y,M));
 const quantum=radius(estimates.map(x=>Math.abs(x-p)),odds);
 return [distribution('Classical sampling','Two equiprobable input cases.',['first','second'],[.5,.5],[row('Exact mean',p),row('Classical standard error at M samples',Math.abs(a-b)/(2*Math.sqrt(M))),row('Classical 81% error radius',classical)]),distribution('Amplitude-estimation phase outcomes','Each integer y decodes to sin²(πy/M); identical estimates can come from distinct phase outcomes.',estimates.map((x,y)=>y+': '+x.toFixed(4)),odds,[row('Exact encoded mean',p),row('Controlled Grover calls',M-1),row('Quantum 81% error radius',quantum),...(p===.5?[row('Grid alignment','Mean 0.5 is exactly on this phase grid; generic means do not have zero error.')]:p===0||p===1?[row('Grid alignment','The endpoint mean is exactly on the grid.')]:[])])];
}};
