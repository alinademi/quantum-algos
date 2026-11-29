import { probs,basis } from '../quantum.ts';
import { choice,distribution,row,runOps,bits,type Lab } from './gate-lab.ts';
import { randomOps } from './rcs.ts';
export const lab:Lab={controls:[choice('seed','Ideal circuit seed',['1','2','3','4','5']),choice('f','Ideal-distribution mixture weight',['0.5','0','0.25','0.75','1'])],run:v=>{
 const p=probs(runOps(basis(4,0),randomOps(+v.seed,3))),f=+v.f,D=p.length,q=p.map(x=>f*x+(1-f)/D),factor=D*p.reduce((s,x)=>s+x*x,0),scores=p.map(x=>D*x-1),mean=q.reduce((s,x,i)=>s+x*scores[i],0),out=distribution('Actual sampling model','Mixture of ideal probabilities and uniform noise; not a general quantum-noise model.',bits(4),q,[row('Mixture weight',f),row('Ideal collision factor',factor),row('Expected linear XEB',mean)]);out.estimate={label:'Linear XEB contribution',values:scores};return [distribution('Ideal probabilities','Exact classical simulation of the seeded circuit.',bits(4),p),out].map(step=>({...step,start:'|0000⟩ for the ideal circuit with seed '+v.seed+'; final sampling mixture is classical'}));
}};
