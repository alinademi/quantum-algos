import { makeGuess } from '../guess.ts';
import { probs } from '../quantum.ts';
import { choice,product,gate,cx,sequence,distribution,bits,row,type Lab } from './gate-lab.ts';
import { range } from './algorithm-fourier.ts';
export const lab:Lab={controls:[choice('secret','Hidden string',bits(3))],run:v=>{
 const n=v.secret.length,w=range(n+1),steps=sequence(product(...range(n).map(()=>'0'),'1'),[...w.map(i=>gate('H',i)),...range(n).filter(i=>v.secret[i]==='1').map(i=>cx(i,n)),...range(n).map(i=>gate('H',i))],'Read the input bits; the target remains |−⟩.',undefined,range(n)),p=probs(steps.at(-1)!.state!);
 return [...steps,distribution('Read hidden string','The CNOTs together implement one logical oracle query. For the all-zero secret, that query acts as the identity (no CNOTs).',bits(n),range(2**n).map(i=>p[2*i]+p[2*i+1]),[row('Hidden string',v.secret),row('Oracle CNOT count',Array.from(v.secret).filter(x=>x==='1').length),row('Oracle queries',1)],range(n))];}};

const odds=lab.run({secret:'101'}).at(-1)!.distribution!;
const decoded=odds.labels[odds.p.indexOf(Math.max(...odds.p))];
export const guess=makeGuess({question:'With secret 101, which string does the ideal input measurement return?',choices:['000','101','111'],answer:['000','101','111'].indexOf(decoded),why:'Choose secret 101. The two CNOTs write a parity phase; the final Hadamards decode it to 101 with certainty.'});
