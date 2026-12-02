import { makeGuess } from '../guess.ts';
import { choice,distribution,row,details,type Lab } from './gate-lab.ts';
export const gapFor=(p:number)=>2*p;
export const phaseForGap=(gap:number)=>2*Math.acos(1-gap);
export const stayProbability=(p:number,t:number)=>(1+(1-gapFor(p))**t)/2;
export const lab:Lab={controls:[choice('p','Switch probability',['0.01','0.05','0.1','0.25','0.5']),choice('t','Classical steps',['0','1','5','10','50'])],run:v=>{
 const p=+v.p,gap=gapFor(p),phase=phaseForGap(gap),a=stayProbability(p,+v.t);return [distribution('Classical walk from state 0','After the chosen number of steps.',['0','1'],[a,1-a],[row('Classical spectral gap',gap),row('Distance from stationary distribution',Math.abs(a-.5))]),details('Quantum reflection-product spectrum','Nontrivial eigenphase magnitude in radians; the walk itself is not a mixing process.',[row('Phase gap',phase),row('Phase gap / √classical gap',phase/Math.sqrt(gap))])];
}};

const stay = lab.run({p:'0.25',t:'1'})[0].distribution!.p[0];
export const guess = makeGuess({question:'With switch probability 0.25, what is the chance of still being in room 0 after one step?',choices:['0.25','0.5','0.75'],answer:[.25,.5,.75].indexOf(stay),why:'At p=0.25 and one step, the complementary stay probability is 0.75, not yet the stationary probability 0.5.'});
