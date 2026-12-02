import { makeGuess } from '../guess.ts';
import { choice,deg,distribution,row,type Lab } from './gate-lab.ts';
export const lab:Lab={controls:[choice('r','Squeezing magnitude',['0.5','0','0.25','1','1.5','2']),choice('phase','Two-source relative squeezing phase (degrees)',['0','90','180'])],run:v=>{
 const r=+v.r,t=Math.tanh(r)**2,N=8,p=[1/Math.cosh(r)];for(let n=1;n<=N;n++)p.push(p[n-1]*(2*n-1)/(2*n)*t);
 // Two equally squeezed independent vacua, total photon number two:
 // input is (|20> + exp(i phase)|02>)/sqrt(2), followed by a balanced beam splitter.
 const pair=2*p[0]*p[1],cos=Math.cos(deg(v.phase??'0')),bunch=(1+cos)/4,coincidence=(1-cos)/2;
 const tail=Math.max(0,1-p.reduce((s,x)=>s+x,0));return [distribution('Single-mode photon counts','Exact even-number probabilities; all odd numbers have probability zero.',[...p.map((_,n)=>String(2*n)),'>16'],[...p,tail],[row('Mean photon number',Math.sinh(r)**2),row('Unresolved tail',tail),row('Two-source probability of total count 2',pair),row('Two-source P(2,0) given total 2',pair?bunch:'not defined (zero probability)'),row('Two-source P(1,1) given total 2',pair?coincidence:'not defined (zero probability)'),row('Two-source P(0,2) given total 2',pair?bunch:'not defined (zero probability)')])];
}};

const pairSplit=Number(lab.run({r:'0.5',phase:'180'})[0].rows!.find(r=>r.label==='Two-source P(1,1) given total 2')!.value);
export const guess = makeGuess({question:'At squeezing 0.5 and relative phase 180°, conditional on two photons, what is the chance of one photon per output?',choices:['0','1/2','1'],answer:[0,.5,1].indexOf(pairSplit),why:'For equal nonzero squeezing and phase 180°, the two bunched amplitudes cancel at the balanced splitter.'});
