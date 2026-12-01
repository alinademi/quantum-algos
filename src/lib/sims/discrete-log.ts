import { makeGuess } from '../guess.ts';
import { defaults, choice,distribution,row,type Lab } from './gate-lab.ts';
import { range } from './algorithm-fourier.ts';
export const lab:Lab={controls:[choice('r','Prime group order',['3','5','7']),choice('s','Secret exponent',['0','1','2'])],run:v=>{
 const r=+v.r,s=+v.s;
 if(![3,5,7].includes(r)||![0,1,2].includes(s))throw Error('Unsupported discrete log lab input.');
 const xy=range(r*r).map(i=>[Math.floor(i/r),i%r]),p=xy.map(([u,w])=>(u*s+w)%r===0?1/r:0); // Exact support from the finite character sum.
 return [distribution('Fourier sample of kernel coset','For a nonzero u, invert u modulo the prime r and solve su+v≡0 (mod r). This toy uses the zero coset; other cosets have the same odds.',xy.map(x=>x.join(', ')),p,[row('Group order',r),row('Secret exponent',s),row('Nonzero relation probability',1-1/r)])].map(step=>({...step,start:'uniform superposition on the zero kernel coset of the selected prime-order group'}));}};

const choices=['0','1','2'] as const;
const dist=lab.run(defaults(lab))[0].distribution!;
export const guess=makeGuess({question:'At the starting order 3 and secret exponent 0, what is the second coordinate of every possible Fourier sample?',choices,answer:choices.findIndex(x=>dist.labels.every((label,i)=>dist.p[i]===0||label.split(', ')[1]===x)),why:'When the secret is zero, the relation su + v ≡ 0 (mod 3) forces v = 0. The first coordinate may vary.'});
