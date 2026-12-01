import { ket0,Z } from '../quantum.ts';
import { choice,op,sequence,row,complex,phaseRotation,type Lab,type Op } from './gate-lab.ts';
import { makeGuess } from '../guess.ts';
import { spectralPrefixes,validateSpectral } from './spectral-polynomial.ts';
import { signal } from './algorithm-hamiltonian.ts';
export const lab:Lab={controls:[choice('x','Encoded x',['0.5','-1','-0.5','0','1']),choice('d','Signal uses',['2','1','3','4','5']),choice('phi','Interleaved Z phase (rad)',['0','0.3',[String(Math.PI/4),'π/4'],[String(Math.PI/2),'π/2']])],run:v=>{
 const x=+v.x,d=+v.d,phi=+v.phi;validateSpectral(x,d,phi);const w=signal(x),ops:Op[]=[];
 for(let j=0;j<d;j++){if(j)ops.push(op('Z phase',phaseRotation(Z,phi),0));ops.push(op('W(x)',w,0));}
 const s=sequence(ket0(),ops,'The top amplitude is the selected complex polynomial entry.','|0⟩');
 spectralPrefixes(x,phi,ops.map(o=>o.name==='W(x)'?'signal':'phase'),true).forEach((state,j)=>{s[j+1].state=state;});
 const z=s.at(-1)!.state![0];s.at(-1)!.rows=[row('Top entry',complex(z)),...(phi===0?[row('Chebyshev prediction',spectralPrefixes(x,0,Array(d).fill('signal'),true).at(-1)![0].re)]:[]),row('Intermediate Z phases',d-1)];return s;
}};

export const guess=makeGuess({question:'With x=0.5, two signal uses and zero phase, what is the top entry?',choices:['0.5','−0.5','0.25'],answer:['0.5','-0.5','0.25'].indexOf(String(lab.run({x:'0.5',d:'2',phi:'0'}).at(-1)!.state![0].re)),why:'Set x to 0.5 and use two signals without a phase. The two turns give 2x²−1, not x².'});
