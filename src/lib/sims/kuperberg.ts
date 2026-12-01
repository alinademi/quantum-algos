import { makeGuess } from '../guess.ts';
import { c,scale,expi,tensor } from '../quantum.ts';
import { choice,cx,apply,branch,stateStep,distribution,row,type Lab } from './gate-lab.ts';
export const lab:Lab={controls:[choice('s','Hidden shift',['0','1','3','7']),choice('k','First label',['1','3','5','7']),choice('l','Second label',['1','3','5','7'])],run:v=>{
 const N=16,k=+v.k,l=+v.l,s=+v.s,psi=(j:number)=>[c(Math.SQRT1_2),scale(expi(2*Math.PI*j*s/N),Math.SQRT1_2)],a=tensor(psi(k),psi(l)),b=apply(a,cx(0,1)),bs=[0,1].map(i=>branch(b,1,i)!);
 return [stateStep('Two phase states','Labels are known; the multiplier of the hidden shift is encoded as relative phase.',a),stateStep('Apply CNOT','Measure the second qubit next.',b),distribution('Measure second qubit','Both branches have probability one half.',['0 (sum)','1 (difference)'],bs.map(x=>x.p)),...bs.map((x,i)=>stateStep('If result '+i,'The first qubit holds the new phase label up to a global phase.',[x.state[i],x.state[2+i]],[row('New label mod 16',(k+(i?-l:l)+N)%N)],{outcome:'second bit = '+i,p:x.p}))].map(step=>({...step,start:'two phase states with labels '+v.k+' and '+v.l+' and hidden shift '+v.s}));}};

const choices=['2','8','14'];
export const guess=makeGuess({question:'Labels k=3 and l=5, result 1: what is the difference label modulo 16?',choices,answer:choices.indexOf(lab.run({s:'1',k:'3',l:'5'}).at(-1)!.rows![0].value),why:'Choose labels 3 and 5 and inspect result 1. The difference 3−5 wraps to 14 modulo 16.'});
