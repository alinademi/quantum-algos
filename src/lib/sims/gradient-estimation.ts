import { c,tensor } from '../quantum.ts';
import { makeGuess } from '../guess.ts';
import { choice,sequence,row,type Lab } from './gate-lab.ts';
import { phaseRegister,qftOps } from './algorithm-fourier.ts';
export const lab:Lab={controls:[choice('a','First integer slope',['1','0','-1','2']),choice('b','Second integer slope',['2','0','-2','3'])],run:v=>{
 const a=+v.a,b=+v.b,M=8,s=tensor(phaseRegister(M,a/M),phaseRegister(M,b/M)),ops=qftOps(3,true);
 const steps=sequence(s,[...ops,...ops.map(o=>({...o,wires:o.wires.map(w=>w+3)}))],'Two inverse Fourier transforms recover the slopes modulo 8.','two slope-encoded registers');
 // Each inverse QFT starts with swaps and uncomputes the phase of one bit
 // at a time, low bit first. The H gate fixes that bit to the encoded residue.
 // These are exact zero certificates for all prefixes, not magnitude cutoffs.
 const residues=[(a+M)%M,(b+M)%M];let fixedMask=0,fixedBits=0;
 for(let k=1;k<steps.length;k++){
  const gate=steps[k].diagram!.ops[k-1];
  if(gate.name==='H†'){const wire=gate.wires[0],bit=2**(5-wire);fixedMask|=bit;if(residues[Math.floor(wire/3)]&(1<<(2-wire%3)))fixedBits|=bit;}
  steps[k].state=steps[k].state!.map((amp,i)=>{if((i&fixedMask)===fixedBits)return amp;if(Math.hypot(amp.re,amp.im)>1e-12)throw Error('gradient state contradicts exact Fourier support');return c(0);});
 }
 steps.at(-1)!.rows=[row('First expected residue',(a+M)%M),row('Second expected residue',(b+M)%M)];return steps;
}};

export const guess=makeGuess({question:'Choose slopes −1 and −2. Which pair of frequency labels appears?',choices:['1, 2','7, 6','6, 7'],answer:['1, 2','7, 6','6, 7'].indexOf((()=>{const i=lab.run({a:'-1',b:'-2'}).at(-1)!.state!.findIndex(z=>z.re!==0||z.im!==0);return (i>>3)+', '+(i&7);})()),why:'Select first slope −1 and second −2. Each residue is modulo eight, giving 7 and 6.'});
