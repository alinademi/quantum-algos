import { makeGuess } from '../guess.ts';
import { choice,distribution,row,type Lab } from './gate-lab.ts';
import { range } from './algorithm-fourier.ts';
import { estimateOdds,decoded } from './algorithm-search.ts';
export const lab:Lab={controls:[choice('K','Strike',['100','80','90','110','120']),choice('m','Phase grid',['4','8','16','32'])],run:v=>{
 const K=+v.K,M=+v.m,price=(120-K)/2,p=price/40;return [distribution('Risk-neutral model','Equal probabilities; risk-free rate zero.',['80','120'],[.5,.5],[row('Down payoff',0),row('Up payoff',120-K),row('Exact model value',price)]),distribution('Ideal phase estimates','Each phase outcome is labeled with its decoded model value.',range(M).map(y=>y+': '+(40*decoded(y,M)).toFixed(3)),estimateOdds(p,M),[row('Encoded mean',p),row('Exact model value',price)])];
}};

const price = Number(lab.run({K:'100',m:'4'})[0].rows!.find(r=>r.label==='Exact model value')!.value);
export const guess = makeGuess({question:'At strike 100, with prices 80 or 120 equally likely, what is the model call value?',choices:['0','10','20'],answer:[0,10,20].indexOf(price),why:'The down case pays zero and the up case pays 20. At zero discount, their equal-weight mean is 10.'});
