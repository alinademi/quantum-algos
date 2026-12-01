import { makeGuess } from '../guess.ts';
import { RY,tensor } from '../quantum.ts';
import { choice,ket,op,control,sequence,branch,stateStep,row,type Lab } from './gate-lab.ts';
export const lab:Lab={controls:[choice('a','Smaller eigenvalue',['0.25','0.5','1']),choice('input','Input',['+','0','1','+i'])],run:v=>{
 if(!lab.controls.every(c=>c.options.some(o=>o.value===v[c.key])))throw new RangeError('unknown HHL setting');
 const a=+v.a,s=ket(v.input),steps=sequence(tensor(s,ket('0')),[op('Rotate for λ=a',control(RY(Math.PI),1,0),0,1),op('Rotate for λ=1',control(RY(2*Math.asin(a))),0,1)],'The flag amplitude is C/λ, with C=a.','right-hand side |'+v.input+'⟩ in the exact diagonal eigenbasis and flag |0⟩',[1]);
 const kept=branch(steps.at(-1)!.state!,1,1)!;
 const success=(a===1||v.input==='0')?1:kept.p;
 return [...steps,stateStep('Accepted solution','Measure the flag and retain outcome 1. The other wire, shown below, is the normalized reciprocal-weighted solution.',[kept.state[1],kept.state[3]],[row('Initial right-hand side','|'+v.input+'⟩, flag |0⟩'),row('Success probability',success),row('Condition number',1/a)],{outcome:'reciprocal rotation flag = 1',p:success})];
}};

const accepted=lab.run({a:'0.25',input:'+'}).at(-1)!;
export const guess=makeGuess({question:'With equal input and eigenvalues 1/4 and 1, which solution direction has more weight after acceptance?',choices:['First direction','Second direction','Equal weights'],answer:Math.abs(accepted.state![0].re)>Math.abs(accepted.state![1].re)?0:Math.abs(accepted.state![0].re)<Math.abs(accepted.state![1].re)?1:2,why:'Set smaller eigenvalue to 0.25 and input to +. Acceptance multiplies the first amplitude by four relative to the second.'});
