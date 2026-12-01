import { makeGuess } from '../guess.ts';
import { probs } from '../quantum.ts';
import { choice,product,gate,op,sequence,permutation,distribution,bits,row,type Lab } from './gate-lab.ts';
import { range,parity } from './algorithm-fourier.ts';
export const lab:Lab={controls:[choice('n','Input bits',['2','3','4']),choice('f','Function',['Constant 0','Constant 1','Parity','Threshold half','Only zero marked'])],run:v=>{
 const n=+v.n,N=2**n,f=(x:number)=>v.f==='Constant 0'?0:v.f==='Constant 1'?1:v.f==='Parity'?parity(x):v.f==='Threshold half'?+(x>=N/2):+(x===0),w=range(N).filter(x=>f(x)).length;
 const wires=range(n+1),steps=sequence(product(...range(n).map(()=>'0'),'1'),[...wires.map(i=>gate('H',i)),op('Oracle U_f',permutation(2*N,i=>(i&~1)|((i&1)^f(i>>1))),...wires),...range(n).map(i=>gate('H',i))],'The target stays in |−⟩.',undefined,range(n)),p=probs(steps.at(-1)!.state!),input=range(N).map(i=>p[2*i]+p[2*i+1]);
 return [...steps,distribution('Read input register','The promise is constant or exactly balanced; otherwise a single result does not decide that property.',bits(n),input,[row('Number of ones',w),row('Ideal zero-string probability',(1-2*w/N)**2),row('Oracle queries',1)],range(n))];}};

const idealZero=lab.run({n:'3',f:'Only zero marked'}).at(-1)!.distribution!.p[0];
export const guess=makeGuess({question:'Three input bits, only zero marked: what is the ideal chance of reading 000?',choices:['0','9/16','1'],answer:[0,9/16,1].findIndex(p=>Math.abs(p-idealZero)<1e-10),why:'Choose three bits and Only zero marked. Seven plus signs and one minus sign yield amplitude 6/8; its squared magnitude is 9/16.'});
