import { makeGuess } from '../guess.ts';
import { tensor,matVec,T } from '../quantum.ts';
import { choice,ket,gate,cx,apply,branch,sequence,stateStep,distribution,row,fidelity,type Lab } from './gate-lab.ts';
export const lab:Lab={
 controls:[choice('input','Data state',['+','0','1','+i','−']),choice('correct','Apply S correction?',['Yes','No'])],
 run:v=>{const target=matVec(T,ket(v.input)),magic=matVec(T,ket('+')),s=tensor(ket(v.input),magic),t=apply(s,cx(0,1)),out=sequence(s,[cx(0,1)],'Control the magic qubit with the data before measuring q1. For some inputs this creates entanglement.','|'+v.input+'⟩ and T|+⟩ magic state',[1]);const bs=[0,1].map(k=>branch(t,1,k)!);out.push(distribution('Measure magic qubit','Both outcomes have probability one half.',['0','1'],bs.map(b=>b.p),undefined,[1]));
 bs.forEach((b,k)=>{const corrected=k&&v.correct==='Yes'?apply(b.state,gate('S')):b.state;const data=[corrected[k],corrected[2+k]];out.push(stateStep('If result '+k,(k&&v.correct==='Yes')?'Result 1 (probability 1/2): S corrects the T† branch up to global phase.':k?'Result 1 (probability 1/2): no correction, so T† up to global phase.':'Result 0 (probability 1/2): the data already has T applied.',data,[row('Fidelity |⟨Tψ|φ⟩|²',fidelity(target,data))],{outcome:'magic qubit = '+k,p:b.p}))});return out.map(step=>({...step,start:'|'+v.input+'⟩ and T|+⟩ magic state'}))}
};
export const guess=makeGuess({
 question:'Input |+⟩, result 1, no S correction: what is the squared fidelity to the desired output?',
 choices:['0','1/2','1'],
 answer:[0,.5,1].findIndex(x=>Math.abs(x-Number(lab.run({input:'+',correct:'No'}).at(-1)!.rows![0].value))<1e-12),
 why:'Set input + and correction No, inspect result 1: the relative phases differ by 90°, giving squared overlap 1/2.'
});
