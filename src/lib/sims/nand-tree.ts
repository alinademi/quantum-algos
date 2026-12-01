import { makeGuess } from '../guess.ts';
import { choice,details,row,type Lab } from './gate-lab.ts';
import { range } from './algorithm-fourier.ts';
// Unit hopping on a line with a finite side tree. An input 1 attaches
// one extra vertex to its leaf. Eliminate tree vertices via Schur complements.
export function treeTransmission(bits:number[],energy:number){
 if(!bits.length||!Number.isInteger(Math.log2(bits.length))||bits.some(b=>b!==0&&b!==1)||!Number.isFinite(energy)||Math.abs(energy)>=2)throw Error('Expected a complete binary tree of bits and energy inside (-2,2)');
 if(energy===0){let roots=bits.slice();while(roots.length>1)roots=range(roots.length/2).map(i=>1-roots[2*i]*roots[2*i+1]);return roots[0];}
 let r=bits.map(b=>b===0?1/energy:energy/(energy*energy-1));
 while(r.length>1)r=range(r.length/2).map(i=>1/(energy-r[2*i]-r[2*i+1]));
 if(Number.isNaN(r[0]))throw Error('Singular intermediate resolvent; use a nonsingular energy');
 const speedSquared=4-energy*energy;
 return speedSquared/(speedSquared+r[0]**2);
}
export const lab:Lab={controls:[choice('d','Tree depth',['2','3','4','5']),choice('pattern','Leaf pattern',['Alternating','All zero','All one','First half one']),choice('energy','Incident energy (hopping = 1)',['0.01','0.005','0.03','0.05'])],run:v=>{
 if(![2,3,4,5].includes(+v.d)||!['Alternating','All zero','All one','First half one'].includes(v.pattern)||![.005,.01,.03,.05].includes(+(v.energy??'0.01')))throw Error('Invalid NAND lab setting');
 const N=2**+v.d;let s=range(N).map(i=>v.pattern==='Alternating'?i%2:v.pattern==='All zero'?0:v.pattern==='All one'?1:+(i<N/2));
 const energy=+(v.energy??'0.01'),transmission=treeTransmission(s,energy);
 const steps=[details('Leaves','Classical exact formula benchmark.',[row('Leaf bits',s.join('')),row('Leaf count',N),row('Quantum bounded-error query scale √N',Math.sqrt(N))])];
 while(s.length>1){s=range(s.length/2).map(i=>1-s[2*i]*s[2*i+1]);steps.push(details('NAND layer','Each parent is NAND of its two children.',[row('Parent bits',s.join(''))]));}steps.at(-1)!.rows!.push(row('Ideal line transmission probability',transmission),row('Ideal reflection probability',1-transmission));return steps;}};

export const guess=makeGuess({question:'With four leaves all equal to 1, what is the NAND root?',choices:['0', '1'],answer:Number(lab.run({d:'2',pattern:'All one',energy:'0.01'}).at(-1)!.rows![0].value),why:'Choose depth 2 and All one. The two lower NAND gates give 0, so the root gives 1.'});
