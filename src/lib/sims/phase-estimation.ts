import { choice,stateStep,sequence,row,type Lab } from './gate-lab.ts';
import { phaseRegister,qftOps } from './algorithm-fourier.ts';
export const lab:Lab={controls:[choice('n','Control bits',['2','3','4','5']),choice('phi','Eigenphase as fraction of a turn',['0','0.25','0.375','0.7','0.95'])],run:v=>{
 const n=+v.n,M=2**n,phi=+v.phi,s=phaseRegister(M,phi),steps=sequence(s,qftOps(n,true),'Measurement gives an integer y, interpreted as y/'+M+'.','phase register after controlled powers');
 steps[0].title='Phase kickback from controlled powers';steps[0].note='An eigenstate target factors out. The control amplitudes have phases 2πkφ.';steps.at(-1)!.rows=[row('Actual phase',phi),row('Phase grid spacing',1/M),row('Base-U calls if repeated',M-1)];return steps;}};
