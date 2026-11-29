import { Z,c,probs } from '../quantum.ts';
import { choice,op,sequence,product,row,phaseRotation,fullMatrix,complex,type Lab } from './gate-lab.ts';
import { walk } from './algorithm-hamiltonian.ts';
// Odd block polynomial for the three signal uses and one helper phase.
export const transformedEntry=(x:number,phi:number)=>c((4*x**3-3*x)*Math.cos(phi),-x*Math.sin(phi));
export const lab:Lab={controls:[choice('a','First singular value',['0.25','0','0.5','0.75','1']),choice('b','Second singular value',['0.75','0','0.5','1']),choice('input','Input',['+','0','1']),choice('phi','Intermediate phase (radians)',['0','0.3',[String(Math.PI/4),'π/4'],[String(Math.PI/2),'π/2']])],run:v=>{
 const a=+v.a,b=+v.b,phi=+v.phi||0,w=op('Signal walk',walk(a,b),0,1),ops=[w,op('Helper Z phase',phaseRotation(Z,phi),0),w,w],m=fullMatrix(2,ops),s=sequence(product('0',v.input),ops,'The helper 0 block is a tunable odd polynomial of the two singular values.',undefined,[0]);
 s.at(-1)!.rows=[row('First transformed entry',complex(m[0][0])),row('Second transformed entry',complex(m[1][1])),row('Signal uses',3),row('Intermediate phase (radians)',phi)];const end=s.at(-1)!,p=probs(end.state!);end.rows!.push(row('Helper 0 probability',p[0]+p[1]),row('Helper 0, data 0 amplitude',complex(end.state![0])),row('Helper 0, data 1 amplitude',complex(end.state![1])));return s;}};
