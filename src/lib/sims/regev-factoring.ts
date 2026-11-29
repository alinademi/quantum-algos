import { choice,details,row,type Lab } from './gate-lab.ts';
import { range,powMod,gcd } from './algorithm-fourier.ts';
export const lab:Lab={controls:[choice('N','Odd composite',['15','21','35']),choice('bases','Exponent bases',['2,11','4,13','2,13']),choice('bound','Grid side',['4','8','12'])],run:v=>{
 const N=+v.N,[a,b]=v.bases.split(',').map(Number),B=+v.bound,rels=range(B).flatMap(i=>range(B).map(j=>({i,j,x:powMod(a,i,N)*powMod(b,j,N)%N}))).filter(z=>(z.i||z.j)&&z.x*z.x%N===1);
 return [details('Search a small exponent grid','Products of powers are classically enumerated, not quantum Fourier samples.',[row('Bases',v.bases),row('Exponent pairs',B*B),row('Squared-residue relations',rels.length),...rels.slice(0,12).map(z=>row('('+z.i+', '+z.j+') → residue',z.x))]),details('Use nontrivial roots','Only residues other than ±1 split N by this method.',rels.filter(z=>z.x!==1&&z.x!==N-1).slice(0,12).map(z=>row('Root '+z.x+' gives gcds',gcd(z.x-1,N)+', '+gcd(z.x+1,N))))];}};
