import { choice,op,sequence,product,row,type Lab } from './gate-lab.ts';
import { walk,pow } from './algorithm-hamiltonian.ts';
export const lab:Lab={controls:[choice('a','First singular value',['0.25','0','0.5','0.75','1']),choice('b','Second singular value',['0.75','0','0.5','1']),choice('input','Input',['+','0','1'])],run:v=>{
 const a=+v.a,b=+v.b,w=walk(a,b),m=pow(w,3),s=sequence(product('0',v.input),Array.from({length:3},()=>op('Signal walk',w,0,1)),'The helper 0 block is the signed odd polynomial of the two singular values.',undefined,[0]);s.at(-1)!.rows=[row('First transformed entry',m[0][0].re),row('Second transformed entry',m[1][1].re),row('First T3 prediction',4*a**3-3*a),row('Second T3 prediction',4*b**3-3*b)];return s;}};
