import { makeGuess } from '../guess.ts';
import { choice,distribution,row,type Lab } from './gate-lab.ts';
import { range } from './algorithm-fourier.ts';
import { estimateOdds,decoded } from './algorithm-search.ts';
export const lab:Lab={controls:[choice('p','True probability',['0.1','0.25','0.5','0.8','0','1']),choice('t','Phase bits',['3','4','5','6']),choice('eps','Error tolerance',['0.1','0.05','0.02'])],run:v=>{
 const eps=v.eps??'0.1';
 if(!['0.1','0.25','0.5','0.8','0','1'].includes(v.p)||!['3','4','5','6'].includes(v.t)||!['0.1','0.05','0.02'].includes(eps))throw Error('invalid amplitude-estimation setting');
 const m=2**+v.t,a=+v.p,p=estimateOdds(a,m),ok=p.reduce((s,x,y)=>s+(Math.abs(decoded(y,m)-a)<=+eps?x:0),0);
 return [distribution('Decode each phase sample','Labels show the phase bin and probability estimate. The estimate is random.',range(m).map(y=>y+' → '+decoded(y,m).toFixed(4)),p,[row('Actual probability',a),row('Chance within tolerance',ok),row('Controlled Grover applications',m-1)])];}};

const half=lab.run({p:'0.5',t:'3',eps:'0.02'})[0].distribution!.p;
const bins=half.flatMap((p,y)=>p>0?[y]:[]).join(' and ');
export const guess=makeGuess({question:'For p = 0.5 and 3 phase bits, which bins can occur?',choices:['2 and 6','0 and 4','All 8 bins'],answer:['2 and 6','0 and 4','All 8 bins'].indexOf(bins),why:'Select p = 0.5 and 3 bits. The two phases are exactly a quarter and three quarters of a turn; both decode to 0.5.'});
