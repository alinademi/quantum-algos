import { makeGuess } from '../guess.ts';
import { defaults } from './gate-lab.ts';
import { c,normalize,probs } from '../quantum.ts';
import { choice,gate,op,permutation,sequence,distribution,row,type Lab } from './gate-lab.ts';
import { parity } from './algorithm-fourier.ts';
// Error bits 100, 010, 001 encode parity rows 01, 10, 11 respectively.
const syndrome=(e:number)=>((e&4)?1:0)^((e&2)?2:0)^((e&1)?3:0);
const decoder=[0,4,2,1];
export const lab:Lab={controls:[choice('b','Desired parity signs',['000','101','111']),choice('a','Polynomial weight',['0.25','0','0.5','1'])],run:v=>{
 const b=parseInt(v.b,2),a=+v.a,initial=normalize(Array.from({length:32},(_,i)=>{if(i&3)return c(0);const e=i>>2;return c(e===0?1:[1,2,4].includes(e)?a*(parity(e&b)?-1:1):0);}));
 const encode=op('Syndrome XOR',permutation(32,i=>i^syndrome(i>>2)),0,1,2,3,4);
 const erase=op('Decode XOR',permutation(32,i=>i^(decoder[i&3]<<2)),0,1,2,3,4);
 const steps=sequence(initial,[encode,erase,gate('H',3),gate('H',4)],'The first three bits have been erased; the syndrome register holds the objective weights.','sparse signed error-state amplitudes',[3,4]);
 const p=probs(steps.at(-1)!.state!),weight=Array.from({length:4},(_,x)=>{let f=0;for(let j=0;j<3;j++)f+=parity(x&(j+1))^((b>>(2-j))&1)?-1:1;return 1+a*f;});
 steps.push(distribution('Polynomial-weighted output','The error register is zero. Samples from the two-bit result are proportional to the squared polynomial weights.', ['00','01','10','11'],p.slice(0,4),[...weight.map((x,i)=>row('Polynomial at '+i.toString(2).padStart(2,'0'),x)),row('Erased-register probability',p.slice(0,4).reduce((s,x)=>s+x,0))],[3,4]));
 return steps;
}};

const p = lab.run(defaults(lab)).at(-1)!.distribution!.p;
const uniqueMaximum = (i: number) => p.every((x,j) => j===i || p[i] > x + 1e-10);
const answer = p.every(x => Math.abs(x-p[0]) < 1e-10) ? 1 : uniqueMaximum(0) ? 0 : uniqueMaximum(3) ? 2 : -1;
export const guess = makeGuess({
  question: "For b = 000 and polynomial weight 0.25, which output has the largest ideal probability?",
  choices: ["00", "All four equally likely", "11"],
  answer,
  why: "At the starting settings, the polynomial is 1.75 at 00 and 0.75 at each other string. Square these weights before normalizing.",
});
