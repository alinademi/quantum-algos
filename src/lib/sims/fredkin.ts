import { probs } from '../quantum.ts';
import { makeGuess } from '../guess.ts';
import { choice, bits, product, control, SWAP, op, cx, ccx, sequence, type Lab } from './gate-lab.ts';
export const fredkin=op('Controlled SWAP',control(SWAP),0,1,2);
export const lab:Lab={
 controls:[choice('control','Control',['1','0','+']),choice('targets','Targets',['01','00','10','11']),choice('method','Implementation',['Direct','Three controlled operations'])],
 run:v=>sequence(product(v.control,v.targets[0],v.targets[1]),v.method==='Direct'?[fredkin]:[cx(1,2),ccx(0,2,1),cx(1,2)],'The target pair swaps only on control 1; the operation preserves superpositions of the control.')
};

const outputs=probs(lab.run({control:'+',targets:'01',method:'Direct'}).at(-1)!.state!).flatMap((p,i)=>p>0?[bits(3)[i]]:[]).join(' and ');
const outcomes=['001 and 101','001 and 110','010 and 101','110 only'];
export const guess=makeGuess({question:'With control |+⟩ and targets 01, which outcomes are possible after Fredkin?',choices:outcomes,answer:outcomes.indexOf(outputs),why:'At control + and targets 01, the direct gate preserves the 001 branch and swaps 101 into 110. Each has probability 1/2.'});
