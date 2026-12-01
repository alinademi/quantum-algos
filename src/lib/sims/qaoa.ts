import { c,expi,RX,probs } from '../quantum.ts';
import { makeGuess } from '../guess.ts';
import { choice,op,sequence,product,row,distribution,type Lab } from './gate-lab.ts';
export const cut=(i:number)=>{const a=i>>2,b=(i>>1)&1,d=i&1;return +(a!==b)+ +(b!==d)+ +(d!==a);};
const optimum=Math.atan(1/Math.sqrt(2));
export const lab:Lab={controls:[choice('gamma','Cost angle (rad)',['0','0.3','0.6',[String(optimum),'0.61548 (optimal with paired β)'],'1',[String(Math.PI/2),'π/2']]),choice('beta','Mixer angle (rad)',['0','0.2',[String(optimum/2),'0.30774 (optimal with paired γ)'],'0.4','0.8',[String(Math.PI/2),'π/2']])],run:v=>{
 const gamma=+v.gamma,beta=+v.beta,phase=Array.from({length:8},(_,i)=>Array.from({length:8},(_,j)=>i===j?expi(-gamma*cut(i)):c(0)));
 const steps=sequence(product('+','+','+'),[op('Cost phase',phase,0,1,2),...Array.from({length:3},(_,i)=>op('Mixer',RX(2*beta),i))]);
 // The paired optimum exactly cancels the two all-equal amplitudes:
 // cos γ=√(2/3), sin γ=1/√3 and 2β=γ.
 if(gamma===optimum&&beta===optimum/2){const final=steps.at(-1)!.state!;for(const i of [0,7]){if(Math.hypot(final[i].re,final[i].im)>1e-12)throw Error('triangle state contradicts exact optimum support');final[i]=c(0);}}
 const p=probs(steps.at(-1)!.state!),expected=p.reduce((t,x,i)=>t+x*cut(i),0);
 steps.push(distribution('Cut-size distribution','Group ideal bit-string probabilities by the number of cut edges.','0 2'.split(' '),[p[0]+p[7],p.slice(1,7).reduce((n,x)=>n+x,0)],[row('Expected cut',expected),row('Optimal cut probability',expected/2)]));return steps;
}};

export const guess=makeGuess({question:'With cost and mixer angles both zero, what is the ideal chance of an optimal triangle cut?',choices:['1/2','3/4','1'],answer:[.5,.75,1].indexOf(Number(lab.run({gamma:'0',beta:'0'}).at(-1)!.rows!.find(r=>r.label==='Optimal cut probability')!.value)),why:'Set both angles to zero. Six of the eight equally likely assignments cut exactly two edges, so the chance is three quarters.'});
