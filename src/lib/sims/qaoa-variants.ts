import { c,RX,probs } from '../quantum.ts';
import { choice,op,sequence,product,row,type Lab } from './gate-lab.ts';
export const lab:Lab={controls:[choice('mixer','Mixer',['exchange','independent']),choice('beta','Mixing time (rad)',['0','0.3',[String(Math.PI/4),'π/4'],[String(Math.PI/2),'π/2']])],run:v=>{
 const t=+v.beta,a=Math.cos(t),b=Math.sin(t),m=[[c(1),c(0),c(0),c(0)],[c(0),c(a),c(0,-b),c(0)],[c(0),c(0,-b),c(a),c(0)],[c(0),c(0),c(0),c(1)]];
 const s=sequence(product('0','1'),v.mixer==='exchange'?[op('Exchange',m,0,1)]:[op('X mixer',RX(2*t),0),op('X mixer',RX(2*t),1)]);const p=probs(s.at(-1)!.state!);s.at(-1)!.rows=[row('Feasible probability',p[1]+p[2]),row('Violation probability',p[0]+p[3])];return s;
}};
