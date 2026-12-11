import { makeGuess } from '../guess.ts';
import { matVec,ket0,probs } from '../quantum.ts';
import { choice,stateStep,row,type Lab } from './gate-lab.ts';
import { twoEvolution } from './algorithm-hamiltonian.ts';
export const lab:Lab={controls:[choice('a','X coupling',['1','0','0.5','2']),choice('b','Z coupling',['1','0','0.5','2']),choice('t','Evolution time',['1','0','0.5','2','3'])],run:v=>{
 if(![0,.5,1,2].includes(+v.a)||![0,.5,1,2].includes(+v.b)||![0,.5,1,2,3].includes(+v.t))throw Error('Invalid Hamiltonian lab setting');
 const a=+v.a,b=+v.b,t=+v.t,s=matVec(twoEvolution(a,b,t),ket0());return [stateStep('Initial state','Start at |0⟩.',ket0()),stateStep('Exact evolution','Analytic exponential of constant aX+bZ in model units.',s,[row('Hamiltonian scale √(a²+b²)',Math.hypot(a,b)),row('Transition probability',probs(s)[1])])];}};

export const guess=makeGuess({question:'With X coupling zero and Z coupling one, can the starting qubit |0⟩ flip?',choices:['Yes', 'No'],answer:Number(lab.run({a:'0',b:'1',t:'1'}).at(-1)!.rows!.find(r=>r.label==='Transition probability')!.value==='0'),why:'Choose X coupling 0, Z coupling 1 and time 1. The Z term changes the phase, not the population.'});
