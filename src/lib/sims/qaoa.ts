import { c,expi,RX,probs } from '../quantum.ts';
import { choice,op,sequence,product,row,distribution,type Lab } from './gate-lab.ts';
export const cut=(i:number)=>{const a=i>>2,b=(i>>1)&1,d=i&1;return +(a!==b)+ +(b!==d)+ +(d!==a);};
export const lab:Lab={controls:[choice('gamma','Cost angle (rad)',['0','0.3','0.6',[String(Math.atan(1/Math.sqrt(2))),'0.61548 (triangle optimum)'],'1',[String(Math.PI/2),'π/2']]),choice('beta','Mixer angle (rad)',['0','0.2',[String(Math.atan(1/Math.sqrt(2))/2),'0.30774 (triangle optimum)'],'0.4','0.8',[String(Math.PI/2),'π/2']])],run:v=>{
 const gamma=+v.gamma,beta=+v.beta,phase=Array.from({length:8},(_,i)=>Array.from({length:8},(_,j)=>i===j?expi(-gamma*cut(i)):c(0)));
 const steps=sequence(product('+','+','+'),[op('Cost phase',phase,0,1,2),...Array.from({length:3},(_,i)=>op('Mixer',RX(2*beta),i))]);
 const p=probs(steps.at(-1)!.state!),expected=p.reduce((t,x,i)=>t+x*cut(i),0);
 steps.push(distribution('Cut-size distribution','Group ideal bit-string probabilities by the number of cut edges.','0 2'.split(' '),[p[0]+p[7],1-p[0]-p[7]],[row('Expected cut',expected),row('Optimal cut probability',expected/2)]));return steps;
}};
