import { makeGuess } from '../guess.ts';
import { defaults, choice,details,row,type Lab } from './gate-lab.ts';
import { range,powMod,gcd } from './algorithm-fourier.ts';
export function relationGrid(N:number,a:number,b:number,B:number){
 return range(B).flatMap(i=>range(B).map(j=>{
  const x=powMod(a,i,N)*powMod(b,j,N)%N,relation=!!(i||j)&&x*x%N===1,useful=relation&&x!==1&&x!==N-1;
  return {i,j,x,relation,useful,factors:useful?[gcd(x-1,N),gcd(x+1,N)]:[]};
 }));
}
export const lab:Lab={controls:[choice('N','Odd composite',['15','21','35']),choice('bases','Exponent bases',['2,11','4,13','2,13']),choice('bound','Grid side',['4','8','12'])],run:v=>{
 const N=+v.N,[a,b]=v.bases.split(',').map(Number),B=+v.bound,rels=relationGrid(N,a,b,B).filter(z=>z.relation);
 return [details('Search a small exponent grid','Products of powers are classically enumerated, not quantum Fourier samples.',[row('Bases',v.bases),row('Exponent pairs',B*B),row('Squared-residue relations',rels.length),...rels.map(z=>row('('+z.i+', '+z.j+') → residue',z.x))]),details('Use nontrivial roots','Only residues other than ±1 split N by this method.',rels.filter(z=>z.useful).map(z=>row('Root '+z.x+' gives gcds',z.factors.join(', '))))];}};

const choices=['1','2','4'] as const;
export const guess=makeGuess({question:'With N = 15 and the starting bases 2 and 11, what residue does exponent pair (2, 0) give?',choices,answer:choices.findIndex(x=>x===lab.run(defaults(lab))[0].rows!.find(r=>r.label==='(2, 0) → residue')?.value),why:'At the starting grid, 2²·11⁰ = 4; its square is 1 modulo 15, and 4 is neither 1 nor −1 modulo 15.'});
