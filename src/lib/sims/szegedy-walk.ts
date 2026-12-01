import { c,probs,scale,mul,sub,inner,type State } from '../quantum.ts';
import { choice,stateStep,row,type Lab } from './gate-lab.ts';
import { makeGuess } from '../guess.ts';
import { range } from './algorithm-fourier.ts';
export function edgeWalk(stay:number,n=4){
 if(!Number.isFinite(stay)||stay<0||stay>1||!Number.isInteger(n)||n<2)throw new RangeError('invalid cycle size or stay probability');
 const p=range(n).map(i=>range(n).map(j=>i===j?stay:(Number((i+1)%n===j)+Number((j+1)%n===i))*(1-stay)/2)),a=range(n).map(i=>range(n*n).map(k=>c(Math.floor(k/n)===i?Math.sqrt(p[i][k%n]):0))),b=range(n).map(j=>range(n*n).map(k=>c(k%n===j?Math.sqrt(p[j][Math.floor(k/n)]):0)));
 const reflection=(s:State,vs:State[])=>s.map((x,k)=>sub(vs.reduce((t,v)=>{const z=mul(scale(inner(v,s),2),v[k]);return c(t.re+z.re,t.im+z.im);},c(0)),x));
 return {a,b,step:(s:State)=>reflection(reflection(s,a),b)};
}
// On the finite dyadic menu, represent edge amplitudes as sqrt(Pxy)*(u_x+v_y).
// The two reflections then update only dyadic coefficients, preserving exact zeros.
export function cyclePrefixes(stay:number,pairs:number):State[]{
 if(![0,.25,.5,.75,1].includes(stay)||!Number.isInteger(pairs)||pairs<0||pairs>4)throw new RangeError('invalid finite walk setting');
 const n=4,p=(x:number,y:number)=>x===y?stay:(Math.abs(x-y)===1||Math.abs(x-y)===3)?(1-stay)/2:0;
 let u=[1,0,0,0],v=[0,0,0,0];
 const state=()=>range(n*n).map(k=>{const x=Math.floor(k/n),y=k%n;return c(Math.sqrt(p(x,y))*(u[x]+v[y]));});
 const states=[state()];
 for(let j=0;j<pairs;j++){
  u=u.map((a,x)=>a+2*v.reduce((s,b,y)=>s+p(x,y)*b,0));v=v.map(b=>-b);
  v=v.map((b,y)=>b+2*u.reduce((s,a,x)=>s+p(x,y)*a,0));u=u.map(a=>-a);
  states.push(state());
 }
 return states;
}
export const lab:Lab={controls:[choice('stay','Stay probability',['0.25','0','0.5','0.75','1']),choice('j','Reflection pairs',['2','0','1','3','4'])],run:v=>{
 const states=cyclePrefixes(+v.stay,+v.j);
 return states.map((s,i)=>stateStep(i?'Reflection pair '+i:'Coherent transition from 0',i?'Reflect in the outgoing and incoming transition subspaces.':'Four positions per register; q0 and q1 encode the first position.',s));
}};
export const guess=makeGuess({question:'With stay probability 1, what happens after four reflection pairs?',choices:['The registers stay at (0,0)','The wave spreads over all edges','The wave moves to (2,2)'],answer:Math.abs(cyclePrefixes(1,4)[4][0].re)===1?0:1,why:'Choose stay probability 1 and four reflection pairs. Both reflections leave the initial edge (0,0) unchanged.'});
