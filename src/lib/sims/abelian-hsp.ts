import { c,matVec,probs } from '../quantum.ts';
import { choice,distribution,row,type Lab } from './gate-lab.ts';
import { range,fourier } from './algorithm-fourier.ts';
export const lab:Lab={controls:[choice('d','Subgroup step d',['1','2','3','4','6','12']),choice('a','Coset offset',['0','1','5'])],run:v=>{
 const N=12,d=+v.d,a=+v.a,s=range(N).map(x=>c((x-a)%d===0?Math.sqrt(d/N):0));
 return [distribution('Coset input','The equal coset superposition is normalized.',range(N).map(String),probs(s),[row('Subgroup size',N/d)]),distribution('Fourier sample','Only characters trivial on H are possible.',range(N).map(String),probs(matVec(fourier(N),s)),[row('Annihilator',range(N).filter(x=>x%(N/d)===0).join(', '))])].map(step=>({...step,start:'equal amplitudes on coset '+v.a+'+H, step '+v.d}));}};
