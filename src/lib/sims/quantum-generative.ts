import { makeGuess } from '../guess.ts';
import { defaults } from './gate-lab.ts';
import { RY,probs } from '../quantum.ts';
import { choice,deg,product,op,cx,sequence,row,type Lab } from './gate-lab.ts';
export const lab:Lab={controls:[choice('theta','Generator angle (degrees)',['0','30','60','90','120','150','180']),choice('target','Target P(11)',['0.25','0','0.5','0.75','1'])],run:v=>{
 const s=sequence(product('0','0'),[op('RY',RY(deg(v.theta)),0),cx(0,1)]),p=probs(s.at(-1)!.state!)[3];s.at(-1)!.rows=[row('Generated P(11)',p),row('Target P(11)',+v.target),row('Target P(00)',1-+v.target),row('Target P(01), P(10)','0, 0'),row('Total variation distance',Math.abs(p-+v.target))];return s;
}};

const steps = lab.run({...defaults(lab), ...{"theta":"60"}});
export const guess = makeGuess({
 question: "At 60 degrees, what is P(11)?",
 choices: ["0.25","0.5","0.75"],
 answer: Number(steps.at(-1)!.rows![0].value)===.25?0:-1,
 why: "Squaring the sine of the half-angle gives a quarter.",
});
