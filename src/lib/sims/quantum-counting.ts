import { makeGuess } from '../guess.ts';
import { choice,distribution,row,type Lab } from './gate-lab.ts';
import { range } from './algorithm-fourier.ts';
import { estimateOdds,decoded } from './algorithm-search.ts';
export const lab:Lab={controls:[choice('M','Marked items out of 16',['1','2','4','7','0','16']),choice('t','Phase bits',['3','4','5'])],run:v=>{
 if(!['1','2','4','7','0','16'].includes(v.M)||!['3','4','5'].includes(v.t))throw Error('invalid counting setting');
 const m=2**+v.t,p=estimateOdds(+v.M/16,m);return [distribution('Phase-estimation outputs','Either eigenphase sign gives the same decoded count. Each label is y → estimated M.',range(m).map(y=>y+' → '+(16*decoded(y,m)).toFixed(3)),p,[row('Actual count',+v.M),row('Phase bins',m),row('Controlled Grover applications',m-1)])];}};

const full=lab.run({M:'16',t:'3'})[0].distribution!.p;
export const guess=makeGuess({question:'All 16 items are marked and the grid has 8 bins. Which phase bin occurs?',choices:['0','4','7'],answer:['0','4','7'].indexOf(String(full.indexOf(1))),why:'Choose M=16 and 3 phase bits. The only phase is half a turn, at bin 4.'});
