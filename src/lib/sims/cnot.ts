import { abs, mul, sub, type State } from '../quantum.ts';
import { makeGuess } from '../guess.ts';
import { row, choice, product, cx, sequence, type Lab } from './gate-lab.ts';
export function concurrence([a,b,c,d]:State){return 2*abs(sub(mul(a,d),mul(b,c)));}
export const lab: Lab = {
 controls:[choice('a','Control q0',['+','0','1','−','+i','−i']),choice('b','Target q1',['0','1','+','−'])],
 run:v=>sequence(product(v.a,v.b),[cx(0,1),cx(0,1)],'CNOT is its own inverse.').map(step=>{const c=concurrence(step.state!);return {...step,rows:[...(step.rows??[]),row('Entangled?',c>1e-10?'Yes':'No'),row('Concurrence (0 product, 1 maximal)',c)]};})
};

export const guess=makeGuess({question:'What is the concurrence after one CNOT on |+⟩|0⟩?',choices:['0','0.5','1'],answer:Math.round(2*concurrence(lab.run({a:'+',b:'0'})[1].state!)),why:'The output is a maximally entangled Bell pair, so concurrence is 1.'});
