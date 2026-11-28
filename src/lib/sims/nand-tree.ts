import { choice,details,row,type Lab } from './gate-lab.ts';
import { range } from './algorithm-fourier.ts';
export const lab:Lab={controls:[choice('d','Tree depth',['2','3','4','5']),choice('pattern','Leaf pattern',['Alternating','All zero','All one','First half one'])],run:v=>{
 const N=2**+v.d;let s=range(N).map(i=>v.pattern==='Alternating'?i%2:v.pattern==='All zero'?0:v.pattern==='All one'?1:+(i<N/2));
 const steps=[details('Leaves','Classical exact formula benchmark.',[row('Leaf bits',s.join('')),row('Leaf count',N),row('Quantum bounded-error query scale √N',Math.sqrt(N))])];
 while(s.length>1){s=range(s.length/2).map(i=>1-s[2*i]*s[2*i+1]);steps.push(details('NAND layer','Each parent is NAND of its two children.',[row('Parent bits',s.join(''))]));}return steps;}};
