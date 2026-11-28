import { c,basis } from '../quantum.ts';
import { choice,gate,op,sequence,eye,bits,row,type Lab } from './gate-lab.ts';
const f=(x:number)=>+(x===3);
const diag=(sign:(x:number)=>number)=>eye(4).map((r,i)=>r.map(z=>c(z.re*sign(i))));
export const lab:Lab={controls:[choice('shift','Hidden shift',bits(2))],run:v=>{
 const s=parseInt(v.shift,2),steps=sequence(basis(2,0),[gate('H',0),gate('H',1),op('Shifted phase oracle',diag(x=>(-1)**f(x^s)),0,1),gate('H',0),gate('H',1),op('Known dual phase',diag(x=>(-1)**f(x)),0,1),gate('H',0),gate('H',1)],'The two-bit bent function is self-dual; measure the shift.','|00⟩');steps.at(-1)!.rows=[row('Expected shift',v.shift)];return steps;}};
