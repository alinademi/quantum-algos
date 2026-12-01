import { c,RX,probs,expi } from '../quantum.ts';
import { makeGuess } from '../guess.ts';
import { choice,op,sequence,product,row,type Lab } from './gate-lab.ts';
export const lab:Lab={controls:[choice('mixer','Mixer',['exchange','independent']),choice('beta','Mixing time (rad)',['0','0.3',[String(Math.PI/4),'π/4'],[String(Math.PI/2),'π/2']])],run:v=>{
 const t=+v.beta,{re:a,im:b}=expi(t),m=[[c(1),c(0),c(0),c(0)],[c(0),c(a),c(0,-b),c(0)],[c(0),c(0,-b),c(a),c(0)],[c(0),c(0),c(0),c(1)]];
 const s=sequence(product('0','1'),v.mixer==='exchange'?[op('Exchange',m,0,1)]:[op('X mixer',RX(2*t),0),op('X mixer',RX(2*t),1)]);const p=probs(s.at(-1)!.state!);s.at(-1)!.rows=[row('Feasible probability',p[1]+p[2]),row('Violation probability',p[0]+p[3])];return s;
}};

export const guess=makeGuess({question:'Set mixing time π/4. Which mixer always keeps exactly one bit equal to 1?',choices:['Exchange','Independent X','Both'],answer:lab.run({mixer:'exchange',beta:String(Math.PI/4)}).at(-1)!.rows![0].value==='1'&&lab.run({mixer:'independent',beta:String(Math.PI/4)}).at(-1)!.rows![0].value!=='1'?0:2,why:'Choose π/4. Exchange stays in the span of 01 and 10; independent X sends half the probability outside that span.'});
