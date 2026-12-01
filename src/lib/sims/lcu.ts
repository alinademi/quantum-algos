import { RY } from '../quantum.ts';
import { choice,product,ket,op,cx,sequence,branch,distribution,row,stateStep,type Lab } from './gate-lab.ts';
export const lab:Lab={controls:[choice('p','Weight of X',['0.25','0','0.5','0.75','1']),choice('input','Target input',['0','1','+','−','+i'])],run:v=>{
 const p=+v.p,theta=p===0.5?Math.PI/2:2*Math.asin(Math.sqrt(p)),steps=sequence(product('0',v.input),[op('PREPARE',RY(theta),0),cx(0,1),op('PREPARE†',RY(-theta),0)],'Measure the helper, q0.',undefined,[0]),s=steps.at(-1)!.state!,a=branch(s,0,0),b=branch(s,0,1);
 const out=[...steps,distribution('Measure helper','Only 0 selects the desired linear combination.',['0 (accepted)','1 (rejected)'],[a?.p??0,b?.p??0],[row('Success probability',a?.p??0)],[0])];
 if(a)out.push(stateStep('Accepted target','The normalized target is proportional to (1−p)I+pX acting on the input.',a.state.slice(0,2),undefined,{outcome:'helper = 0',p:a.p}));return out;}};
