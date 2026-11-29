import { choice,details,row,type Lab } from './gate-lab.ts';
import { range } from './algorithm-fourier.ts';
// Unit hopping on a line with a finite side tree. An input 1 attaches
// one extra vertex to its leaf. Eliminate tree vertices via Schur complements.
export function treeTransmission(bits:number[],energy:number){
 let r=bits.map(b=>1/(energy-b/energy));
 while(r.length>1)r=range(r.length/2).map(i=>1/(energy-r[2*i]-r[2*i+1]));
 const speedSquared=4-energy*energy;
 return speedSquared/(speedSquared+r[0]**2);
}
export const lab:Lab={controls:[choice('d','Tree depth',['2','3','4','5']),choice('pattern','Leaf pattern',['Alternating','All zero','All one','First half one']),choice('energy','Incident energy (hopping = 1)',['0.01','0.005','0.03','0.05'])],run:v=>{
 const N=2**+v.d;let s=range(N).map(i=>v.pattern==='Alternating'?i%2:v.pattern==='All zero'?0:v.pattern==='All one'?1:+(i<N/2));
 const energy=+(v.energy??'0.01'),transmission=treeTransmission(s,energy);
 const steps=[details('Leaves','Classical exact formula benchmark.',[row('Leaf bits',s.join('')),row('Leaf count',N),row('Quantum bounded-error query scale √N',Math.sqrt(N))])];
 while(s.length>1){s=range(s.length/2).map(i=>1-s[2*i]*s[2*i+1]);steps.push(details('NAND layer','Each parent is NAND of its two children.',[row('Parent bits',s.join(''))]));}steps.at(-1)!.rows!.push(row('Ideal line transmission probability',transmission),row('Ideal reflection probability',1-transmission));return steps;}};
