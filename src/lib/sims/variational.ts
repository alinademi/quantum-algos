import { makeGuess } from '../guess.ts';
import { defaults } from './gate-lab.ts';
import { matVec,RY,ket0 } from '../quantum.ts';
import { choice,stateStep,row,type Lab } from './gate-lab.ts';
export const lab:Lab={controls:[choice('theta','Initial angle (rad)',['0.5','0','1','2',[String(Math.PI),'π']]),choice('rate','Learning rate',['0.1','0.5','1','2.5'])],run:v=>{
 let t=+v.theta,eta=+v.rate;return Array.from({length:13},(_,i)=>{const s=stateStep('Iteration '+i,'Exact expectation and ordinary gradient descent.',matVec(RY(t),ket0()),[row('Angle',t),row('Energy',Math.cos(t)),row('Gradient',-Math.sin(t))]);t+=eta*(t===Math.PI?0:Math.sin(t));return s;});
}};

const steps = lab.run({...defaults(lab), ...{"theta":"0"}});
export const guess = makeGuess({
 question: "Starting at angle 0, what happens after 12 updates?",
 choices: ["Energy stays 1","Energy falls to −1"],
 answer: Number(steps.at(-1)!.rows![1].value)===1?0:-1,
 why: "The derivative at angle 0 is zero even though energy is maximal.",
});
