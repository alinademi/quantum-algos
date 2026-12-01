import { makeGuess } from '../guess.ts';
import { exactFourierSupport } from './fourier-support.ts';
import { range } from './algorithm-fourier.ts';
import { choice,stateStep,sequence,row,type Lab } from './gate-lab.ts';
import { phaseRegister,qftOps } from './algorithm-fourier.ts';
export const lab:Lab={controls:[choice('n','Control bits',['2','3','4','5']),choice('phi','Eigenphase as fraction of a turn',['0','0.25','0.375','0.7','0.95'])],run:v=>{
 const n=+v.n,M=2**n,phi=+v.phi,s=phaseRegister(M,phi),steps=sequence(s,qftOps(n,true),'Measurement gives an integer y, interpreted as y/'+M+'.','phase register after controlled powers');
 const fractions:Record<string,[number,number]>={'0':[0,1],'0.25':[1,4],'0.375':[3,8],'0.7':[7,10],'0.95':[19,20]};const [num,den]=fractions[v.phi];
 exactFourierSupport(n,true,range(M).map(k=>k*num),den,steps);
 steps[0].title='Phase kickback from controlled powers';steps[0].note='An eigenstate target factors out. The control amplitudes have phases 2πkφ.';steps.at(-1)!.rows=[row('Actual phase',phi),row('Phase grid spacing',1/M),row('Base-U calls if repeated',M-1)];return steps;}};

export const guess=makeGuess({question:'With two controls and phase 0.25, which integer is measured?',choices:['0','1','2'],answer:['0','1','2'].indexOf(String(lab.run({n:'2',phi:'0.25'}).at(-1)!.state!.findIndex(z=>z.re!==0||z.im!==0))),why:'Select two control bits and phase 0.25. Four times one quarter is one, exactly on the grid.'});
