import { makeGuess } from '../guess.ts';
import { defaults } from './gate-lab.ts';
import { c,normalize,probs } from '../quantum.ts';
import { choice,stateStep,row,type Lab } from './gate-lab.ts';
export function filteredState(p:number,t:number){return normalize([c(Math.sqrt(p)),c(Math.sqrt(1-p)*Math.exp(-t))]);}
export const lab:Lab={controls:[choice('p','Initial ground weight',['0.25','0','0.5','0.75','1']),choice('tau','Final imaginary time',['0','0.5','1','2','4'])],run:v=>{
 const p=+v.p;return Array.from({length:5},(_,i)=>{const t=+v.tau*i/4,s=filteredState(p,t);return stateStep('Imaginary time '+t,'Direct normalized nonunitary filter, not a unitary gate.',s,[row('Energy',probs(s)[1])]);});
}};

const steps = lab.run({...defaults(lab), ...{"p":"0","tau":"4"}});
export const guess = makeGuess({
 question: "With zero initial ground weight, what is the final energy?",
 choices: ["1","0","0.5"],
 answer: Number(steps.at(-1)!.rows![0].value)===1?0:-1,
 why: "The filter cannot create a missing ground component.",
});
