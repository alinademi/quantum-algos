import { makeGuess } from '../guess.ts';
import { choice,op,gate,product,sequence,permutation,distribution,row,probability,type Lab } from './gate-lab.ts';
export const truth=['00','11','01','10'];
export const lab:Lab={controls:[choice('f','Truth table f(0) f(1)',truth)],run:v=>{
 if(!truth.includes(v.f))throw Error('Expected one of four binary truth tables');
 const f=v.f.split('').map(Number),steps=sequence(product('0','1'),[gate('H',0),gate('H',1),op('Oracle U_f',permutation(4,i=>(i&2)|((i&1)^f[i>>1])),0,1),gate('H',0)],'The target is unchanged; read q0.',undefined,[0]);
 const p=probability(steps.at(-1)!.state!,0);return [...steps,distribution('Read input','0 means constant; 1 means balanced. One query.', ['0 (constant)','1 (balanced)'],[1-p,p],[row('f(0) XOR f(1)',f[0]^f[1]),row('Oracle queries',1)],[0])];}};

const output=lab.run({f:'10'}).at(-1)!.distribution!.p;
export const guess=makeGuess({question:'For f(0)=1 and f(1)=0, what will the final input qubit say?',choices:['0 (constant)','1 (balanced)','Either at random'],answer:output[0]===1?0:output[1]===1?1:2,why:'Choose truth table 10. The two values differ, so interference leaves the input bit at 1 with certainty.'});
