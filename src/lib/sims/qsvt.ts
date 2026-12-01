import { makeGuess } from '../guess.ts';
import { spectralPrefixes } from './spectral-polynomial.ts';
import { Z,c,mul,probs } from '../quantum.ts';
import { choice,op,sequence,product,row,phaseRotation,complex,type Lab } from './gate-lab.ts';
import { walk } from './algorithm-hamiltonian.ts';
// Odd block polynomial for the three signal uses and one helper phase.
export const transformedEntry=(x:number,phi:number)=>spectralPrefixes(x,phi,['signal','phase','signal','signal'],false).at(-1)![0];
export const lab:Lab={controls:[choice('a','First singular value',['0.25','0','0.5','0.75','1']),choice('b','Second singular value',['0.75','0','0.5','1']),choice('input','Input',['+','0','1']),choice('phi','Intermediate phase (radians)',['0','0.3',[String(Math.PI/4),'π/4'],[String(Math.PI/2),'π/2']])],run:v=>{
 const a=+v.a,b=+v.b,phi=+v.phi;if(![0,.25,.5,.75,1].includes(a)||![0,.5,.75,1].includes(b)||![0,.3,Math.PI/4,Math.PI/2].includes(phi))throw Error('invalid singular-value menu');const w=op('Signal walk',walk(a,b),0,1),ops=[w,op('Helper Z phase',phaseRotation(Z,phi),0),w,w],s=sequence(product('0',v.input),ops,'The helper 0 block is a tunable odd polynomial of the two singular values.',undefined,[0]);
 const aa=spectralPrefixes(a,phi,['signal','phase','signal','signal'],false),bb=spectralPrefixes(b,phi,['signal','phase','signal','signal'],false),initial=s[0].state!;aa.forEach((p,j)=>{const q=bb[j];s[j+1].state=[mul(p[0],initial[0]),mul(q[0],initial[1]),mul(p[1],initial[0]),mul(q[1],initial[1])];});
 s.at(-1)!.rows=[row('First transformed entry',complex(aa.at(-1)![0])),row('Second transformed entry',complex(bb.at(-1)![0])),row('Signal uses',3),row('Intermediate phase (radians)',phi)];const end=s.at(-1)!,p=probs(end.state!);end.rows!.push(row('Helper 0 probability',p[0]+p[1]),row('Helper 0, data 0 amplitude',complex(end.state![0])),row('Helper 0, data 1 amplitude',complex(end.state![1])));return s;}};

export const guess=makeGuess({question:'With first singular value 0.5, input |0⟩ and phase zero, what is the transformed first entry?',choices:['−1','0','1'],answer:[-1,0,1].indexOf(lab.run({a:'0.5',b:'0.75',phi:'0',input:'0'}).at(-1)!.state![0].re),why:'Set a=0.5, input 0 and phase zero. The odd polynomial returns −1, a signed entry rather than a negative probability.'});
