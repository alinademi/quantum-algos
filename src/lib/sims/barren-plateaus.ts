import { makeGuess } from '../guess.ts';
import { defaults } from './gate-lab.ts';
import { choice,details,row,type Lab } from './gate-lab.ts';
export const lab:Lab={controls:[choice('n','Qubits',['1','2','3','4','6','8','12','16','24'])],run:v=>{
 const n=+v.n;return Array.from({length:n},(_,i)=>details('System size '+(i+1),'Analytic ensemble variance; independent angles uniform over one turn.',[row('Global gradient mean',0),row('Global gradient variance',2**-(i+1)),row('Local gradient variance',0.5),row('Global RMS gradient',2**(-(i+1)/2))]));
}};

const steps = lab.run({...defaults(lab), ...{"n":"4"}});
export const guess = makeGuess({
 question: "At four qubits, what is the global variance?",
 choices: ["1/16","1/2","1/4"],
 answer: Number(steps.at(-1)!.rows![1].value)===1/16?0:-1,
 why: "Each of four independent squared factors averages to one half.",
});
