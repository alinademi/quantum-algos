import { choice,distribution,row,type Lab } from './gate-lab.ts';
export const lab:Lab={controls:[choice('beta','Inverse temperature β',['0','0.5','1','2','5']),choice('delta','Energy gap',['1','0.25','2'])],run:v=>{
 const gap=+v.delta,r=Math.exp(-Number(v.beta)*gap),z=1+r,p=r/z;return [distribution('Thermal energy distribution','Exact Gibbs probabilities in the two-level energy basis.', ['Ground','Excited'],[1-p,p],[row('Partition function',z),row('Mean energy',gap*p),row('Purity',(1-p)**2+p*p)])].map(step=>({...step,start:'two-level Gibbs mixture in energy basis at β = '+v.beta}));}};
