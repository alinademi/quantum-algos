import { c, add, sub, scale } from '../quantum.ts';
import { makeGuess } from '../guess.ts';
import { choice,product,ket,op,cx,sequence,branch,distribution,row,stateStep,type Lab } from './gate-lab.ts';
export const lab:Lab={controls:[choice('p','Weight of X',['0.25','0','0.5','0.75','1']),choice('input','Target input',['0','1','+','−','+i'])],run:v=>{
 const p=+v.p,a0=Math.sqrt(1-p),b0=Math.sqrt(p),prep=[[c(a0),c(-b0)],[c(b0),c(a0)]],inv=[[c(a0),c(b0)],[c(-b0),c(a0)]],psi=ket(v.input),steps=sequence(product('0',v.input),[op('PREPARE',prep,0),cx(0,1),op('PREPARE†',inv,0)],'Measure the helper, q0.',undefined,[0]);
 // Exact branch algebra: accepted=(1-p)ψ+pXψ, rejected=√p(1-p)(Xψ−ψ).
 // Preserve every genuine nonzero component; structural zeros cancel algebraically.
 const s=[...psi.map((z,j)=>add(scale(z,1-p),scale(psi[1-j],p))),...psi.map((z,j)=>scale(sub(psi[1-j],z),a0*b0))];
 steps.at(-1)!.state=s;
 const a=branch(s,0,0),b=branch(s,0,1);
 const out=[...steps,distribution('Measure helper','Only 0 selects the desired linear combination.',['0 (accepted)','1 (rejected)'],[a?.p??0,b?.p??0],[row('Success probability',a?.p??0)],[0])];
 if(a)out.push(stateStep('Accepted target','The normalized target is proportional to (1−p)I+pX acting on the input.',a.state.slice(0,2),undefined,{outcome:'helper = 0',p:a.p}));return out;}};
export const guess=makeGuess({question:'Set X weight 0.5 and target input −. What is the ideal chance of accepting helper 0?',choices:['0%','50%','100%'],answer:Math.round(2*lab.run({p:'0.5',input:'−'})[4].distribution!.p[0]),why:'Choose weight 0.5 and input −. X negates the target, so the two accepted contributions cancel exactly.'});
