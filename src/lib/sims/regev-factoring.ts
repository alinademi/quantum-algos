import { makeGuess } from '../guess.ts';
import { defaults, choice,details,row,type Lab } from './gate-lab.ts';
import { range,powMod,gcd } from './algorithm-fourier.ts';
export const lab:Lab={controls:[choice('N','Odd composite',['15','21','35']),choice('bases','Exponent bases',['2,11','4,13','2,13']),choice('bound','Grid side',['4','8','12'])],run:v=>{
 const N=+v.N,[a,b]=v.bases.split(',').map(Number),B=+v.bound,rels=range(B).flatMap(i=>range(B).map(j=>({i,j,x:powMod(a,i,N)*powMod(b,j,N)%N}))).filter(z=>(z.i||z.j)&&z.x*z.x%N===1);
 return [details('Search a small exponent grid','Products of powers are classically enumerated, not quantum Fourier samples.',[row('Bases',v.bases),row('Exponent pairs',B*B),row('Squared-residue relations',rels.length),...rels.slice(0,12).map(z=>row('('+z.i+', '+z.j+') → residue',z.x))]),details('Use nontrivial roots','Only residues other than ±1 split N by this method.',rels.filter(z=>z.x!==1&&z.x!==N-1).slice(0,12).map(z=>row('Root '+z.x+' gives gcds',gcd(z.x-1,N)+', '+gcd(z.x+1,N))))];}};

const choices=['1','2','4'] as const;
export const guess=makeGuess({question:'With N = 15 and the starting bases 2 and 11, what residue does exponent pair (2, 0) give?',choices,answer:choices.findIndex(x=>x===lab.run(defaults(lab))[0].rows!.find(r=>r.label==='(2, 0) → residue')?.value),why:'At the starting grid, 2²·11⁰ = 4; its square is 1 modulo 15, and 4 is neither 1 nor −1 modulo 15.'});
