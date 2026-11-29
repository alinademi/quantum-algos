import { c,normalize,RY } from '../quantum.ts';
import { choice,op,cx,product,sequence,row,fidelity,deg,type Lab } from './gate-lab.ts';
const bell=normalize([c(1),c(0),c(0),c(1)]);
export const lab:Lab={controls:[choice('theta','Y angle (degrees)',['0','45','90','135','180','270']),choice('entangle','Entangling gate',['yes','no'])],run:v=>{
 const ops=[op('RY',RY(deg(v.theta)),0)];if(v.entangle==='yes')ops.push(cx(0,1));const s=sequence(product('0','0'),ops);s.at(-1)!.rows=[row('Bell target fidelity |⟨ψ|φ⟩|²',fidelity(s.at(-1)!.state!,bell)),row('Gate count',ops.length)];return s;
}};
