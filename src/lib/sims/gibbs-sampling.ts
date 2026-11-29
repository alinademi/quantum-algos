import { choice,distribution,row,type Lab } from './gate-lab.ts';
// Lazy Metropolis chain on two diagonal energy levels, initialized in ground.
export function thermalWalk(beta:number,gap:number,steps:number){
 const up=.5*Math.exp(-beta*gap),down=.5;let p=0;
 for(let j=0;j<steps;j++)p=(1-p)*up+p*(1-down);
 return p;
}
export const lab:Lab={controls:[choice('beta','Inverse temperature β',['0','0.5','1','2','5']),choice('delta','Energy gap',['1','0.25','2']),choice('steps','Lazy Metropolis steps',['1','0','2','4','8','16'])],run:v=>{
 const gap=+v.delta,r=Math.exp(-Number(v.beta)*gap),z=1+r,p=r/z;return [distribution('Thermal energy distribution','Exact Gibbs probabilities in the two-level energy basis.', ['Ground','Excited'],[1-p,p],[row('Partition function',z),row('Mean energy',gap*p),row('Purity',(1-p)**2+p*p),row('Upward transition (lazy proposal)',r/2),row('Downward transition',.5),row('Excited probability after selected steps from ground',thermalWalk(+v.beta,gap,+(v.steps??'1'))),row('Distance to Gibbs distribution',Math.abs(p-thermalWalk(+v.beta,gap,+(v.steps??'1'))))])].map(step=>({...step,start:'two-level Gibbs mixture in energy basis at β = '+v.beta}));}};
