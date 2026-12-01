import { makeGuess } from '../guess.ts';
import { choice,distribution,row,type Lab } from './gate-lab.ts';
// Lazy Metropolis chain on two diagonal energy levels, initialized in ground.
export function thermalWalk(beta:number,gap:number,steps:number){
 if(!Number.isFinite(beta)||beta<0||!Number.isFinite(gap)||gap<0||!Number.isSafeInteger(steps)||steps<0)throw new RangeError('invalid thermal walk');
 const up=.5*Math.exp(-beta*gap),down=.5;let p=0;
 for(let j=0;j<steps;j++)p=(1-p)*up+p*(1-down);
 return p;
}
export const lab:Lab={controls:[choice('beta','Inverse temperature β',['0','0.5','1','2','5']),choice('delta','Energy gap',['1','0.25','2']),choice('steps','Lazy Metropolis steps',['1','0','2','4','8','16'])],run:v=>{
 const beta=+v.beta,gap=+v.delta,steps=+(v.steps??'1');if(![0,.5,1,2,5].includes(beta)||![1,.25,2].includes(gap)||![1,0,2,4,8,16].includes(steps))throw new RangeError('unsupported menu');const r=Math.exp(-Number(v.beta)*gap),z=1+r,p=r/z;return [distribution('Thermal energy distribution','Exact Gibbs probabilities in the two-level energy basis.', ['Ground','Excited'],[1-p,p],[row('Partition function',z),row('Mean energy',gap*p),row('Purity',(1-p)**2+p*p),row('Upward transition (lazy proposal)',r/2),row('Downward transition',.5),row('Excited probability after selected steps from ground',thermalWalk(beta,gap,steps)),row('Total variation distance to Gibbs distribution',Math.abs(p-thermalWalk(beta,gap,steps)))])].map(step=>({...step,start:'two-level Gibbs mixture in energy basis at β = '+v.beta}));}};

const p=lab.run({beta:'0',delta:'2',steps:'1'})[0].distribution!.p[1];
export const guess=makeGuess({question:'At inverse temperature β = 0 and energy gap 2, what is the excited Gibbs probability?',choices:['0%','50%','100%'],answer:[0,.5,1].indexOf(p),why:'Choose β = 0 and gap 2. Both Boltzmann weights are 1, so the Gibbs target assigns half to each level.'});
