import { makeGuess } from '../guess.ts';
import { probs } from '../quantum.ts';
import { choice, sequence, product, gate, op, type Lab, row } from './gate-lab.ts';
import { funcs, bitOracle, f } from './oracles.ts';
export const lab:Lab={
 controls:[choice('f','Function',funcs),choice('a','Prepare input q0',['+','0','1']),choice('b','Prepare input q1',['+','0','1'])],
 run:v=>{const s=sequence(product(v.a,v.b,'0'),[op('Bit oracle',bitOracle(v.f),0,1,2)],'One standard-basis measurement returns just one input-output pair.');s.at(-1)!.rows=['00','01','10','11'].map((x,i)=>row('f('+x+') (computed classically, not read from state)',f(v.f,i)));return s}
};

const uniformProbability=Math.max(...probs(lab.run({f:'XOR',a:'+',b:'+'}).at(-1)!.state!));
export const guess=makeGuess({question:'With both input bits in +, what is the ideal probability of each of the four possible pairs?',choices:['1/4','1/2','1'],answer:[.25,.5,1].findIndex(p=>Math.abs(p-uniformProbability)<1e-12),why:'The four orthogonal input-output pairs have equal amplitude, so each has probability one quarter.'});
