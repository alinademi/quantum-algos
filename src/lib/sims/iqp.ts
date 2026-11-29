import { Z,kron,basis } from '../quantum.ts';
import { choice,gate,phaseRotation,op,sequence,runOps,fidelity,row,type Lab } from './gate-lab.ts';
export const lab:Lab={controls:[choice('a','Z phase (rad)',['0','0.3','0.7',[String(Math.PI/2),'π/2']]),choice('b','ZZ phase (rad)',['0','0.4',[String(Math.PI/4),'π/4'],[String(Math.PI/2),'π/2']]),choice('order','Diagonal order',['forward','reverse'])],run:v=>{
 const H=[gate('H',0),gate('H',1),gate('H',2)],mid=[op('Z phase',phaseRotation(Z,+v.a),0),op('ZZ phase',phaseRotation(kron(Z,Z),+v.b),0,1),op('ZZ phase',phaseRotation(kron(Z,Z),+v.b),1,2)],start=basis(3,0),s=sequence(start,[...H,...(v.order==='forward'?mid:[...mid].reverse()),...H]),other=runOps(start,[...H,...(v.order==='forward'?[...mid].reverse():mid),...H]);s.at(-1)!.rows=[row('Opposite order fidelity |⟨ψ|φ⟩|²',fidelity(s.at(-1)!.state!,other))];return s;
}};
