import { c,expi,abs2,add,scale } from '../quantum.ts';
import { choice,distribution,row,type Lab } from './gate-lab.ts';
import { range } from './algorithm-fourier.ts';
export const lab:Lab={controls:[choice('r','Prime group order',['3','5','7']),choice('s','Secret exponent',['0','1','2'])],run:v=>{
 const r=+v.r,s=+v.s,xy=range(r*r).map(i=>[Math.floor(i/r),i%r]),p=xy.map(([u,w])=>abs2(range(r).reduce((a,b)=>add(a,scale(expi(2*Math.PI*(u*s*b+w*b)/r),1/r**1.5)),c(0))));
 return [distribution('Fourier sample of kernel coset','For a nonzero u, invert u modulo the prime r and solve su+v=0. This toy uses the zero coset; other cosets have the same odds.',xy.map(x=>x.join(', ')),p,[row('Group order',r),row('Secret exponent',s),row('Nonzero relation probability',1-1/r)])].map(step=>({...step,start:'uniform superposition on the zero kernel coset of the selected prime-order group'}));}};
