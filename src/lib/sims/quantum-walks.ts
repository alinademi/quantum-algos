import { makeGuess } from '../guess.ts';
import { tensor,probs } from '../quantum.ts';
import { choice,distribution,row,ket,apply,gate,op,permutation,type Lab } from './gate-lab.ts';
import { range } from './algorithm-fourier.ts';
import { vertex } from './algorithm-walks.ts';
export const lab:Lab={controls:[choice('steps','Walk steps',['4','0','1','2','3','5','6']),choice('coin','Initial coin',['+i','0','1','+'])],run:v=>{
 const N=16,labels=range(N).map(i=>String(i-N/2)),shift=op('Conditional shift',permutation(2*N,i=>i<N?(i+N-1)%N:N+(i-N+1)%N),0,1,2,3,4);
 let s=tensor(ket(v.coin),vertex(N,N/2)),classical=range(N).map(i=>+(i===N/2)),steps=[];
 for(let t=0;t<=+v.steps;t++){if(t){s=apply(apply(s,gate('H',0)),shift);classical=range(N).map(i=>(classical[(i+1)%N]+classical[(i+N-1)%N])/2);}
 const p=probs(s),q=range(N).map(i=>p[i]+p[i+N]),variance=(xs:number[])=>{const mean=xs.reduce((a,x,i)=>a+x*(i-N/2),0);return xs.reduce((a,x,i)=>a+x*(i-N/2-mean)**2,0);};
 steps.push(distribution('Position after '+t+' steps','Coin is ignored; paths remain coherent between steps. Classical comparison uses fresh fair coins.',labels,q,[row('Classical probabilities',classical.join(', ')),row('Quantum variance',variance(q)),row('Classical variance',variance(classical))]));}return steps;}};

export const guess=makeGuess({question:'After one step from coin +, where is the walker?',choices:['Always at -1','Always at +1','Half at each'],answer:lab.run({steps:'1',coin:'+'}).at(-1)!.distribution!.p[7]>.99?0:lab.run({steps:'1',coin:'+'}).at(-1)!.distribution!.p[9]>.99?1:2,why:'With coin + and one step, the Hadamard makes coin 0, so the whole amplitude moves left.'});
