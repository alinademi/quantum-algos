import { makeGuess } from '../guess.ts';
import { spectralPrefixes,validateSpectral } from './spectral-polynomial.ts';
import { c,ket0 } from '../quantum.ts';
import { choice,op,sequence,row,type Lab } from './gate-lab.ts';
export const lab:Lab={controls:[choice('x','Encoded eigenvalue',['0.5','-1','-0.5','0','1']),choice('d','Walk steps',['2','1','3','4','5'])],run:v=>{
 const x=+v.x,d=+v.d;validateSpectral(x,d);const s=Math.sqrt(1-x*x),w=[[c(x),c(s)],[c(-s),c(x)]],steps=sequence(ket0(),Array.from({length:d},()=>op('Signal walk',w,0)),'The helper returns with amplitude cos(d arccos x).','|0⟩');spectralPrefixes(x,0,Array(d).fill('signal'),false).forEach((state,j)=>{steps[j+1].state=state;});steps.at(-1)!.rows=[row('Eigenphase angle in radians',Math.acos(x)),row('Return amplitude',steps.at(-1)!.state![0].re),row('Encoded eigenvalue',x)];return steps;}};

export const guess=makeGuess({question:'If the encoded eigenvalue is 0.5, what is the helper-zero amplitude after three walk steps?',choices:['−1','0','1'],answer:[-1,0,1].indexOf(lab.run({x:'0.5',d:'3'}).at(-1)!.state![0].re),why:'Choose x=0.5 and three steps. The angle π/3 adds three times, giving a return amplitude of −1.'});
