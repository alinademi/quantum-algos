import { makeGuess } from '../guess.ts';
import { c } from '../quantum.ts';
import { choice,distribution,stateStep,row,type Lab } from './gate-lab.ts';
export function filterWeights(p:number,gap:number,beta:number){
 if(!Number.isFinite(p)||p<0||p>1||!Number.isFinite(gap)||gap<=0||!Number.isFinite(beta)||beta<0)throw new RangeError("invalid filter parameters");
 const attenuation=Math.exp(-2*gap*beta),excited=(1-p)*attenuation,accept=p+excited;
 if(!(accept>0))throw new RangeError("filter acceptance numerically zero; conditional state undefined");
 return {accept,reject:(1-p)*-Math.expm1(-2*gap*beta),ground:p/accept,excited:excited/accept,joint:p};
}
export const lab:Lab={controls:[choice('p','Initial ground weight',['0.1','0','0.5','1']),choice('gap','Energy gap',['1','0.25','2']),choice('beta','Filter strength',['1','0','2','4'])],run:v=>{
 const p=+v.p,f=filterWeights(p,+v.gap,+v.beta),s=f.accept,q=f.ground;return [distribution('Filter flag','Squared norm of the filtered vector gives the ideal success probability.', ['Accepted','Rejected'],[s,f.reject],[row('Initial ground weight',p)]),stateStep('Accepted normalized state','Basis 0 means ground, 1 means excited.',[c(Math.sqrt(q)),c(Math.sqrt(f.excited))],[row('Conditional ground weight',q),row('Joint accepted and ground probability',f.joint)],{outcome:'filter accepted',p:s})].map(step=>({...step,start:'initial state with ground probability '+p}));}};

export const guess=makeGuess({question:'With initial ground weight 0, gap 1 and filter strength 4, what is the conditional ground weight?',choices:['0','1/2','1'],answer:[0,.5,1].indexOf(Number(lab.run({p:'0',gap:'1',beta:'4'})[1].rows!.find(r=>r.label==='Conditional ground weight')!.value)),why:'At p = 0, even the strongest shown filter cannot create a missing component. It only shrinks the excited component.'});
