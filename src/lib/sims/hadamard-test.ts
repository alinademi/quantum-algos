import { makeGuess } from '../guess.ts';
import { X,Z,P,inner,matVec } from '../quantum.ts';
import { choice, product, ket, gate, op, control, deg, sequence, distribution, measurementDistribution, row,type Lab } from './gate-lab.ts';
export const lab:Lab={
 controls:[choice('state','Data state',['+','+i','0','1','−']),choice('unitary','U',['P','X','Z']),choice('angle','P angle (degrees)',['90','45','180','0'],v=>v.unitary==='P'),choice('part','Estimate',['Real','Imaginary'])],
 run:v=>{const u=v.unitary==='P'?P(deg(v.angle)):v.unitary==='X'?X:Z;const exp=inner(ket(v.state),matVec(u,ket(v.state)));const ops=[gate('H'),op('Controlled U',control(u),0,1),...(v.part==='Imaginary'?[gate('S†')]:[]),gate('H')];const s=sequence(product('0',v.state),ops,'Read only the helper q0. +1 for 0 and −1 for 1.',undefined,[0]);const p=measurementDistribution(s.at(-1)!.state!,[0]).p,z=p[0]-p[1];s.push({...distribution('Measure only helper q0','Each shot estimates one binary value: 0 is +1 and 1 is −1.', ['0','1'],p,[row('Helper expectation',z),row('Direct inner product component',v.part==='Real'?exp.re:exp.im)],[0]),estimate:{label:v.part.toLowerCase()+' component',values:[1,-1]},start:'|0⟩ |'+v.state+'⟩'});return s}
};
export const guess=makeGuess({question:'With data |1⟩, U=P(90°) and the Imaginary setting, what is the chance of helper 0?',choices:['0%','50%','100%'],answer:Math.round(2*lab.run({state:'1',unitary:'P',angle:'90',part:'Imaginary'}).at(-1)!.distribution!.p[0]),why:'The controlled phase gives a positive imaginary overlap i. S† and the final H turn it into certain helper 0.'});
