import { RY,tensor } from '../quantum.ts';
import { choice,ket,op,control,sequence,branch,stateStep,row,type Lab } from './gate-lab.ts';
export const lab:Lab={controls:[choice('a','Smaller eigenvalue',['0.25','0.5','1']),choice('input','Input',['+','0','1','+i'])],run:v=>{
 const a=+v.a,s=ket(v.input),steps=sequence(tensor(s,ket('0')),[op('Rotate for λ=a',control(RY(Math.PI),1,0),0,1),op('Rotate for λ=1',control(RY(2*Math.asin(a))),0,1)],'The flag amplitude is C/λ, with C=a.','right-hand side |'+v.input+'⟩ in the exact diagonal eigenbasis and flag |0⟩',[1]);
 const kept=branch(steps.at(-1)!.state!,1,1)!;
 return [...steps,stateStep('Accepted solution','Measure the flag and retain outcome 1. The other wire, shown below, is the normalized reciprocal-weighted solution.',[kept.state[1],kept.state[3]],[row('Initial right-hand side','|'+v.input+'⟩, flag |0⟩'),row('Success probability',kept.p),row('Condition number',1/a)],{outcome:'reciprocal rotation flag = 1',p:kept.p})];
}};
