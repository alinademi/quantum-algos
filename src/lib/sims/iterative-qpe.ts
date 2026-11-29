import { choice,distribution,details,bits,row,type Lab } from './gate-lab.ts';
import { range } from './algorithm-fourier.ts';
export function iterative(n:number,phi:number){
 let p=[1],rounds=[p];
 for(let r=0;r<n;r++){
  const next=range(2**(r+1)).map(()=>0);
  p.forEach((w,l)=>{const one=Math.sin(Math.PI*(2**(n-1-r)*phi-l/2**(r+1)))**2;next[l]+=w*(1-one);next[l+2**r]+=w*one;});
  p=next;rounds.push(p);
 }return rounds;
}
export const lab:Lab={controls:[choice('n','Output bits',['2','3','4','5']),choice('phi','Eigenphase',['0.25','0.375','0.7','0.95','0'])],run:v=>{
 const n=+v.n,phi=+v.phi,rounds=iterative(n,phi);
 return rounds.slice(1).map((p,r)=>distribution('After '+(r+1)+' rounds','One reusable probe; the displayed bits are the '+(r+1)+' least significant bits so far. Probabilities average over all earlier feedback branches.',bits(r+1),p,[row('Controlled power used',2**(n-1-r)),row('Actual phase',phi),row('Output resolution',1/2**n)])).map(step=>({...step,start:'reusable |+⟩ probe and eigenstate at phase '+v.phi+' turns'}));}};
