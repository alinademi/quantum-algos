import { makeGuess } from '../guess.ts';
import { choice,distribution,details,bits,row,type Lab } from './gate-lab.ts';
import { range } from './algorithm-fourier.ts';
export function iterative(n:number,phi:number){
 if(!Number.isInteger(n)||n<1||n>20||!Number.isFinite(phi))throw Error('invalid iterative register');
 const grid=(phi%1)*2**n,nearest=Math.round(grid),e=grid-nearest;
 let p=[1],rounds=[p];
 for(let r=0;r<n;r++){
  const next=range(2**(r+1)).map(()=>0);
  p.forEach((w,l)=>{const m=2**(r+1),odds=(offset:number)=>{
    const j=nearest-l-offset,k=j-m*Math.round(j/m);
    if(e===0){if(k===0)return 0;if(Math.abs(k)===m/2)return 1;}
    return Math.sin(Math.PI*(k+e)/m)**2;
   };const one=odds(0),zero=odds(m/2);next[l]+=w*zero;next[l+2**r]+=w*one;});
  p=next;rounds.push(p);
 }return rounds;
}
export const lab:Lab={controls:[choice('n','Output bits',['2','3','4','5']),choice('phi','Eigenphase',['0.25','0.375','0.7','0.95','0'])],run:v=>{
 const n=+v.n,phi=+v.phi,rounds=iterative(n,phi);
 return rounds.slice(1).map((p,r)=>distribution('After '+(r+1)+' rounds','One reusable probe; the displayed bits are the '+(r+1)+' least significant bits so far. Probabilities average over all earlier feedback branches.',bits(r+1),p,[row('Controlled power used',2**(n-1-r)),row('Actual phase',phi),row('Output resolution',1/2**n)])).map(step=>({...step,start:'reusable |+⟩ probe and eigenstate at phase '+v.phi+' turns'}));}};

export const guess=makeGuess({question:'At phase 0.375 with three bits, which bit is found first?',choices:['0','1'],answer:iterative(3,.375)[1].findIndex(x=>x===1),why:'Select three output bits and phase 0.375. The fraction is binary 0.011, so the largest controlled power reveals the last bit, 1.'});
