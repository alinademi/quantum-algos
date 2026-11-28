import { matVec,probs } from '../quantum.ts';
import { choice,ket,stateStep,row,type Lab } from './gate-lab.ts';
import { twoEvolution } from './algorithm-hamiltonian.ts';
export const lab:Lab={controls:[choice('g','Final field',['0.25','0.5','1','2']),choice('T','Total time',['0','1','4','10','20'])],run:v=>{
 const g=+v.g,T=+v.T,N=512;let s=ket('+');const out=[stateStep('Easy ground state','Ground state of −X.',s)];
 for(let i=0;i<N;i++){const u=(i+.5)/N;s=matVec(twoEvolution(-(1-u),-u*g,T/N),s);if((i+1)%(N/4)===0)out.push(stateStep('Schedule '+(i+1)/N,'Midpoint numerical evolution, before measurement.',s,[row('Final target |0⟩ probability',probs(s)[0]),row('Minimum path gap',2*g/Math.hypot(1,g))]));}return out;
}};
