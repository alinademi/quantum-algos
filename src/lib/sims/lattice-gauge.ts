import { makeGuess } from '../guess.ts';
import { X,I,kron,basis,matVec } from '../quantum.ts';
import { choice,stateStep,row,phaseRotation,type Lab } from './gate-lab.ts';
import { probs } from '../quantum.ts';
export const lab:Lab={controls:[choice('term','Evolution term',['X⊗X⊗X','X⊗I⊗I']),choice('time','Time',['0.5','0','1',[String(Math.PI/2),'π/2']])],run:v=>{
 if(!['X⊗X⊗X','X⊗I⊗I'].includes(v.term)||![.5,0,1,Math.PI/2].includes(+v.time))throw new RangeError('unsupported menu');const p=v.term==='X⊗X⊗X'?kron(X,kron(X,X)):kron(X,kron(I,I)),s=matVec(phaseRotation(p,+v.time),basis(3,0)),q=probs(s);return [{...stateStep('Gauge-sector evolution','The physical +1,+1 sector consists of |000⟩ and |111⟩ in this toy.',s,[row('Probability in physical sector',q[0]+q[7]),row('Constraint-preserving term?',v.term==='X⊗X⊗X'?'Yes':'No')]),start:'|000⟩'}];}};

const q=probs(lab.run({term:'X⊗I⊗I',time:String(Math.PI/2)})[0].state!);
export const guess=makeGuess({question:'At time π/2 with only the left switch flipped, what is the physical-sector probability?',choices:['0%','50%','100%'],answer:[0,.5,1].indexOf(q[0]+q[7]),why:'Choose X⊗I⊗I and π/2. The starting |000⟩ becomes −i|100⟩, outside the allowed sector.'});
