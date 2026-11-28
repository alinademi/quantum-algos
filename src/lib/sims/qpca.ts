import { choice,distribution,row,type Lab } from './gate-lab.ts';
import { phaseOdds,range } from './algorithm-fourier.ts';
export const lab:Lab={controls:[choice('p','First eigenvalue',['0.25','0.125','0.3','0.5','0.75']),choice('u','Eigenvector',['0','1']),choice('n','Phase bits',['2','3','4','5'])],run:v=>{
 const p=+v.p,phi=v.u==='0'?p:1-p,M=2**+v.n;return [distribution('Density spectrum','A diagonal mixed state.',['0','1'],[p,1-p]),distribution('Phase estimate','Exact QPE distribution conditional on the chosen eigenstate of exp(2πiρ).',range(M).map(y=>String(y/M)),phaseOdds(M,phi),[row('Actual eigenphase',phi),row('Grid spacing',1/M)])];
}};
