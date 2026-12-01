import { makeGuess } from '../guess.ts';
import { type State } from '../quantum.ts';
import { choice,product,gate,op,permutation,sequence,row,measurementDistribution,type Lab,type Op } from './gate-lab.ts';
// Finite cyclic head-position model (not a universal QTM): q0 coin, q1q2 position.
export const shift=op('Conditional head shift',permutation(8,i=>((i&4)|(((i&3)+(i&4?1:3))%4))),0,1,2);
export const headDistribution=(s:State)=>measurementDistribution(s,[1,2]).p;
export const lab:Lab={
 controls:[choice('pos','Initial head position',['0','1','2','3']),choice('coin','Internal direction',['0','+','1']),choice('steps','Number of steps',['1','2','3','4'])],
 run:v=>{const s=sequence(product(v.coin,...(+v.pos).toString(2).padStart(2,'0')),[...Array.from({length:+v.steps},()=>[gate('H'),shift]).flat()],'q0 is the internal coin; q1q2 are the head position on a four-site ring. Tape symbols are fixed in this toy model.');s.forEach(step=>{step.rows=[...(step.rows??[]),...headDistribution(step.state!).map((p,i)=>row('Head position '+i,p))]});return s}
};
export const guess=makeGuess({
 question:'Start with coin 0 and position 0. Where is the head after three steps?',
 choices:['Position 0','Position 1','Position 2','Position 3'],
 answer:headDistribution(lab.run({coin:'0',pos:'0',steps:'3'}).at(-1)!.state!).findIndex(p=>p>.99),
 why:'Set coin 0, position 0, steps 3: paths to position 1 cancel while both coin components at position 3 survive.'
});
