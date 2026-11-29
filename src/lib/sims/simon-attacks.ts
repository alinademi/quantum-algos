import { c,probs } from '../quantum.ts';
import { choice,distribution,row,runOps,gate,type Lab } from './gate-lab.ts';
import { range,parity } from './algorithm-fourier.ts';
const P=[0,3,5,6,7,2,1,4];
export const lab:Lab={controls:[choice('k','Secret mask',['100','001','010','011','101','110','111'])],run:v=>{
 const k=parseInt(v.k,2),f=range(8).map(x=>P[x^k]^P[x]^3),fibers=range(8).map(y=>f.filter(x=>x===y).length).filter(x=>x>0),joint=range(64).map(i=>c(f[i>>3]===(i&7)?1/Math.sqrt(8):0)),s=runOps(joint,[gate('H',0),gate('H',1),gate('H',2)]),p=range(8).map(y=>probs(s).slice(y*8,y*8+8).reduce((a,b)=>a+b,0));return [distribution('Function outputs','For a uniformly selected classical input.',range(8).map(y=>y.toString(2).padStart(3,'0')),range(8).map(y=>f.filter(x=>x===y).length/8),[row('Nonempty fiber sizes',fibers.join(', ')),row('Exact Simon promise',fibers.every(x=>x===2)?'yes':'no')]),distribution('Input Fourier marginal','Trace out the cipher output register.',range(8).map(y=>y.toString(2).padStart(3,'0')),p,[row('Forbidden parity probability',p.reduce((a,b,y)=>a+(parity(y&k)?b:0),0))])].map((step,i)=>({...step,start:i===0?'uniform classical input':'uniform input superposition and zero output register before evaluating f'}));
}};
