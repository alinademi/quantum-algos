import { makeGuess } from '../guess.ts';
import { c,basis,probs } from '../quantum.ts';
import { choice,gate,op,sequence,eye,bits,row,type Lab } from './gate-lab.ts';
const f=(x:number)=>+(x===3);
const diag=(sign:(x:number)=>number)=>eye(4).map((r,i)=>r.map(z=>c(z.re*sign(i))));
export const lab:Lab={controls:[choice('shift','Hidden shift',bits(2))],run:v=>{
 const s=parseInt(v.shift,2),steps=sequence(basis(2,0),[gate('H',0),gate('H',1),op('Shifted phase oracle',diag(x=>(-1)**f(x^s)),0,1),gate('H',0),gate('H',1),op('Known dual phase',diag(x=>(-1)**f(x)),0,1),gate('H',0),gate('H',1)],'The two-bit bent function is self-dual; measure the shift.','|00⟩');steps.at(-1)!.rows=[row('Expected shift',v.shift)];return steps;}};

const decodedOdds=probs(lab.run({shift:'10'}).at(-1)!.state!);
export const guess=makeGuess({question:'With hidden shift 10, which string will the ideal measurement produce after both phase operations and the final Hadamards?',choices:['00','01','10','11'],answer:decodedOdds.indexOf(Math.max(...decodedOdds)),why:'Choose shift 10. The known dual phase removes the bent function’s own signs, leaving the hidden shift’s sign pattern for the final Hadamards.'});
