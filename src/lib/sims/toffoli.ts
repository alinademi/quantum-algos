import { makeGuess } from '../guess.ts';
import { probs } from '../quantum.ts';
import { choice, bits, bstate, product, ccx, cx, sequence, type Lab } from './gate-lab.ts';
export const lab:Lab={
 controls:[choice('mode','Gate',['Toffoli','SWAP via CNOTs']),choice('start','Input bits',['110',...bits(3).filter(x=>x!=='110')])],
 run:v=>sequence(bstate(v.start),v.mode==='Toffoli'?[ccx(0,1,2),ccx(0,1,2)]:[cx(0,1),cx(1,0),cx(0,1)],v.mode==='Toffoli'?'Toffoli applied twice returns the start.':'The first two bits have exchanged places.')
};

const afterFirst=probs(lab.run({mode:'Toffoli',start:'110'})[1].state!);
export const guess=makeGuess({question:'Start with 110 and apply Toffoli once. Which output has ideal probability 1?',choices:['110','111','000'],answer:[6,7,0].map(i=>afterFirst[i]).findIndex(p=>p===1),why:'Both controls in 110 are 1, so the first Toffoli flips the target to 1. The second Toffoli restores 110.'});
