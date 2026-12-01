import { makeGuess } from '../guess.ts';
import { choice,distribution,details,row,type Lab } from './gate-lab.ts';
import { orbit,gcd,periodOdds,convergents,range } from './algorithm-fourier.ts';
export const lab:Lab={controls:[choice('N','Modulus',['15','21','35']),choice('a','Base',['2','4','11','13']),choice('t','Counting bits',['4','6','8'])],run:v=>{
 const N=+v.N,a=+v.a,M=2**+v.t,r=orbit(a,N),p=periodOdds(M,r.length);
 const peaks=range(M).sort((a,b)=>p[b]-p[a]).slice(0,Math.min(6,M));
 return [details('Modular orbit','A classical enumeration of the tiny orbit gives a benchmark for quantum phase sampling.',[row('Successive residues',r.join(', ')),row('Order',r.length)]),distribution('Read phase sample','Equivalent ideal law from tracing out the modular residues, or mixing the r eigenphase distributions uniformly. Continued fractions can suggest reduced denominators.',range(M).map(y=>y+'/'+M),p,[row('Ideal probability that a convergent has benchmark order',p.reduce((s,q,y)=>s+(convergents(y,M).some(([,b])=>b===r.length)?q:0),0)),...peaks.map(y=>row('Outcome '+y+'/'+M+' convergents',convergents(y,M).map(([a,b])=>a+'/'+b).join(', ')))])];}};

export const guess=makeGuess({question:'For base 2 modulo 15, what is the order?',choices:['2','4','8'],answer:['2','4','8'].indexOf(String(orbit(2,15).length)),why:'Select N=15 and base 2. The displayed orbit 1,2,4,8 returns to 1 after four multiplications.'});
