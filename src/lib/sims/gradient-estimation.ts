import { expi,scale,tensor } from '../quantum.ts';
import { choice,stateStep,sequence,row,type Lab } from './gate-lab.ts';
import { phaseRegister,qftOps } from './algorithm-fourier.ts';
export const lab:Lab={controls:[choice('a','First integer slope',['1','0','-1','2']),choice('b','Second integer slope',['2','0','-2','3'])],run:v=>{
 const a=+v.a,b=+v.b,M=8,s=tensor(phaseRegister(M,a/M),phaseRegister(M,b/M)),ops=qftOps(3,true);
 const steps=sequence(s,[...ops,...ops.map(o=>({...o,wires:o.wires.map(w=>w+3)}))],'Two inverse Fourier transforms recover the slopes modulo 8.','two slope-encoded registers');
 steps.at(-1)!.rows=[row('First expected residue',(a+M)%M),row('Second expected residue',(b+M)%M)];return steps;
}};
