import { makeGuess } from '../guess.ts';
import { probs } from '../quantum.ts';
import { choice, bits, bstate, gate, cx, rotation, sequence, fullMatrix, matrixRows, type Lab } from './gate-lab.ts';
export const lab:Lab={
 controls:[choice('start','Input bits',bits(2)),choice('order','Circuit',['H then CNOT','CNOT then H','H then RZ then CNOT'])],
 run:v=>{const ops=v.order==='H then CNOT'?[gate('H'),cx(0,1)]:v.order==='CNOT then H'?[cx(0,1),gate('H')]:[gate('H'),rotation('Z',90),cx(0,1)];const s=sequence(bstate(v.start),ops,'This is the output before measuring.');s.at(-1)!.rows=[...(s.at(-1)!.rows??[]),...matrixRows(fullMatrix(2,ops)).map((r,i)=>({...r,label:'Whole circuit, row '+i}))];return s}
};

const p11=probs(lab.run({start:'00',order:'H then CNOT'}).at(-1)!.state!)[3];
export const guess=makeGuess({question:'From 00, what is the ideal chance of reading 11 after H then CNOT?',choices:['0%','50%','100%'],answer:Math.round(2*p11),why:'H then CNOT on 00 makes equal amplitudes for 00 and 11. Reverse the order and 11 has zero probability.'});
