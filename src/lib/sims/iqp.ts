import { makeGuess } from '../guess.ts';
import { Z,kron,basis,probs } from '../quantum.ts';
import { choice,gate,phaseRotation,op,sequence,runOps,fidelity,row,type Lab } from './gate-lab.ts';
export const lab:Lab={controls:[choice('a','Z exponent coefficient a (rad)',['0','0.3','0.7',[String(Math.PI/2),'π/2']]),choice('b','ZZ exponent coefficient b (rad)',['0','0.4',[String(Math.PI/4),'π/4'],[String(Math.PI/2),'π/2']]),choice('order','Diagonal order',['forward','reverse'])],run:v=>{
 const H=[gate('H',0),gate('H',1),gate('H',2)],mid=[op('exp(−iaZ)',phaseRotation(Z,+v.a),0),op('exp(−ibZZ)',phaseRotation(kron(Z,Z),+v.b),0,1),op('exp(−ibZZ)',phaseRotation(kron(Z,Z),+v.b),1,2)],start=basis(3,0),s=sequence(start,[...H,...(v.order==='forward'?mid:[...mid].reverse()),...H]),other=runOps(start,[...H,...(v.order==='forward'?[...mid].reverse():mid),...H]);s.at(-1)!.rows=[row('Opposite order fidelity |⟨ψ|φ⟩|²',fidelity(s.at(-1)!.state!,other))];return s;
}};

const output = probs(lab.run({a:String(Math.PI/2),b:'0',order:'forward'}).at(-1)!.state!);
export const guess = makeGuess({question:'With Z exponent coefficient a = π/2 and ZZ exponent coefficient b = 0, which output is certain?',choices:['000','100','111'],answer:[0,4,7].findIndex(i=>Math.abs(output[i]-1)<1e-10),why:'The full Z rotation is 2a = π: exp(−iaZ) = −iZ. Between the Hadamards this acts as −iX on qubit 0, so the ideal output is 100.'});
