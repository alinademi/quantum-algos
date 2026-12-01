import { makeGuess } from '../guess.ts';
import { choice,distribution,row,type Lab } from './gate-lab.ts';
import { range } from './algorithm-fourier.ts';
export const lab:Lab={controls:[choice('d','Subgroup step d',['1','2','3','4','6','12']),choice('a','Coset offset',['0','1','5'])],run:v=>{
 const N=12,d=+v.d,a=+v.a;
 if(![1,2,3,4,6,12].includes(d)||![0,1,5].includes(a))throw Error('Unsupported cyclic HSP lab input.');
 // The finite character sum is exactly zero outside the annihilator.
 const input=range(N).map(x=>(x-a)%d===0?d/N:0),p=range(N).map(y=>y%(N/d)===0?1/d:0);
 return [distribution('Coset input','The equal coset superposition is normalized.',range(N).map(String),input,[row('Subgroup size',N/d)]),distribution('Fourier sample','Only characters trivial on H are possible.',range(N).map(String),p,[row('Annihilator',range(N).filter(x=>x%(N/d)===0).join(', '))])].map(step=>({...step,start:'equal amplitudes on coset '+v.a+'+H, step '+v.d}));}};
const choices=['0, 3, 6, 9','0, 4, 8','All 12 frequencies'];
export const guess=makeGuess({question:'For subgroup step 3, which Fourier outcomes are possible?',choices,answer:choices.indexOf(lab.run({d:'3',a:'0'}).at(-1)!.rows![0].value),why:'Choose step 3 and offset 0. Only frequencies that are multiples of 4 have nonzero probability; changing the coset offset does not change these odds.'});
