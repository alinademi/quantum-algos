import { c,probs,scale,mul,sub,inner,type State } from '../quantum.ts';
import { choice,stateStep,row,type Lab } from './gate-lab.ts';
import { range } from './algorithm-fourier.ts';
export function edgeWalk(stay:number,n=4){
 if(!Number.isFinite(stay)||stay<0||stay>1||!Number.isInteger(n)||n<2)throw new RangeError('invalid cycle size or stay probability');
 const p=range(n).map(i=>range(n).map(j=>i===j?stay:(Number((i+1)%n===j)+Number((j+1)%n===i))*(1-stay)/2)),a=range(n).map(i=>range(n*n).map(k=>c(Math.floor(k/n)===i?Math.sqrt(p[i][k%n]):0))),b=range(n).map(j=>range(n*n).map(k=>c(k%n===j?Math.sqrt(p[j][Math.floor(k/n)]):0)));
 const reflection=(s:State,vs:State[])=>s.map((x,k)=>sub(vs.reduce((t,v)=>{const z=mul(scale(inner(v,s),2),v[k]);return c(t.re+z.re,t.im+z.im);},c(0)),x));
 return {a,b,step:(s:State)=>reflection(reflection(s,a),b)};
}
export const lab:Lab={controls:[choice('stay','Stay probability',['0.25','0','0.5','0.75','1']),choice('j','Reflection pairs',['2','0','1','3','4'])],run:v=>{
 const {a,step}=edgeWalk(+v.stay);let s=a[0],steps=[stateStep('Coherent transition from 0','Four positions per register; q0 and q1 encode the first position.',s)];
 for(let i=1;i<=+v.j;i++){s=step(s);steps.push(stateStep('Reflection pair '+i,'Reflect in the outgoing and incoming transition subspaces.',s));}return steps;}};
