import { makeGuess } from '../guess.ts';
import { defaults } from './gate-lab.ts';
import { choice,distribution,row,type Lab } from './gate-lab.ts';
export const lab:Lab={controls:[choice('c','Upper bound',['0.25','0.5','0.75','1']),choice('p','Candidate weight',['0','0.25','0.5','0.75','1'])],run:v=>{
 const c=+v.c,p=+v.p;return [distribution('Candidate mixture','Diagonal density matrix; may violate the constraint.',['0','1'],[1-p,p],[row('Objective',p),row('Feasible',p<=c?'yes':'no')]),distribution('Certified optimum','The constraint gives the upper bound; this feasible mixture attains it.',['0','1'],[1-c,c],[row('Optimal objective',c)])];
}};

const steps = lab.run({...defaults(lab), ...{}});
export const guess = makeGuess({
 question: "With bound 0.25, what is the best feasible objective?",
 choices: ["0.25","0.5","1"],
 answer: steps.at(-1)!.distribution!.p[1]===.25?0:-1,
 why: "The constraint caps p at 0.25, and that value is feasible.",
});
