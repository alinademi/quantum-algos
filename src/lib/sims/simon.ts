import { makeGuess } from '../guess.ts';
import { probs } from '../quantum.ts';
import { choice,product,gate,op,sequence,permutation,distribution,bits,row,type Lab } from './gate-lab.ts';
import { range,parity } from './algorithm-fourier.ts';
export const lab:Lab={controls:[choice('secret','Nonzero hidden mask',bits(3).slice(1))],run:v=>{
 const n=3,N=8,s=parseInt(v.secret,2),f=(x:number)=>Math.min(x,x^s),w=range(2*n),steps=sequence(product(...w.map(()=>'0')),[...range(n).map(i=>gate('H',i)),op('Oracle U_f',permutation(N*N,i=>(i&~(N-1))|((i&(N-1))^f(i>>n))),...w),...range(n).map(i=>gate('H',i))],'Ignore the output label; keep input measurement outcomes.',undefined,range(n)),p=probs(steps.at(-1)!.state!),d=range(N).map(y=>p.slice(y*N,(y+1)*N).reduce((a,b)=>a+b,0));
 return [...steps,distribution('Sample an equation','Every nonzero-probability y satisfies y·s = 0. Multiple independent draws are required.',bits(n),d,[row('Allowed equations',bits(n).filter((_,y)=>!parity(y&s)).join(', ')),row('Unknown mask',v.secret),row('Rank needed',n-1)],range(n))];}};

const d=lab.run({secret:'101'}).at(-1)!.distribution!;
const count=d.p.filter(p=>p>0).length;
export const guess=makeGuess({question:'For hidden mask 101, how many of the eight possible equations have nonzero ideal probability?',choices:['2','4','8'],answer:[2,4,8].indexOf(count),why:'Choose secret 101. Exactly four vectors have even dot product with it, including 000, which conveys no constraint.'});
