import { makeGuess } from '../guess.ts';
import { defaults } from './gate-lab.ts';
import { X,Y,Z } from '../quantum.ts';
import { choice,ket,distribution,stateStep,row,type Lab } from './gate-lab.ts';
import { expectation } from './algorithm-hamiltonian.ts';
export const lab:Lab={controls:[choice('state','Prepared state',['0','1','+','−','+i','−i']),choice('P','Requested Pauli',['X','Y','Z'])],run:v=>{
 const s=ket(v.state),axes=['X','Y','Z'] as const,m=[X,Y,Z].map(h=>expectation(s,h)),p=m.flatMap(x=>[(1+x)/6,(1-x)/6]),values=axes.flatMap(x=>x===v.P?[3,-3]:[0,0]),mean=p.reduce((t,x,i)=>t+x*values[i],0),second=p.reduce((t,x,i)=>t+x*values[i]**2,0),out=distribution('Six possible records','Axis chosen uniformly, then measure its two outcomes.',axes.flatMap(x=>[x+' +',x+' −']),p,[row('Estimator mean',mean),row('Exact Pauli expectation',m[axes.indexOf(v.P as typeof axes[number])]),row('Estimator variance',second-mean*mean)]);out.estimate={label:'Shadow estimator',values};return [stateStep('Prepared state','Each record uses a fresh copy.',s),out];
}};

const steps = lab.run({...defaults(lab), ...{"state":"0","P":"Z"}});
export const guess = makeGuess({
 question: "For state |0⟩, what is the ideal Z estimator mean?",
 choices: ["1","3","0"],
 answer: Number(steps.at(-1)!.rows![0].value)===1?0:-1,
 why: "Only one third of records measure Z, and those contribute +3.",
});
