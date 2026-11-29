import { c,basis,normalize } from '../quantum.ts';
import { choice,sequence,row,type Lab } from './gate-lab.ts';
import { range,qftOps } from './algorithm-fourier.ts';
export const lab:Lab={controls:[choice('n','Qubits',['2','3','4']),choice('input','Input pattern',['Basis 1','Even positions','Every fourth position','Uniform']),choice('inverse','Transform',['QFT','Inverse QFT'])],run:v=>{
 const n=+v.n,N=2**n,stride=v.input==='Even positions'?2:v.input==='Every fourth position'?4:1,start=v.input==='Basis 1'?basis(n,1):normalize(range(N).map(i=>c(+(i%stride===0))));
 const steps=sequence(start,qftOps(n,v.inverse==='Inverse QFT'),'Output bits are in numerical order after the swaps.',v.input==='Every fourth position'&&n===2?'Every fourth position: |00⟩ only':v.input);
 steps.at(-1)!.rows=[row('Hadamard gates',n),row('Controlled phases',n*(n-1)/2),row('SWAPs',Math.floor(n/2))];return steps;}};
