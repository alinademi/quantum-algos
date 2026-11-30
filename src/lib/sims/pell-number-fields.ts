import { makeGuess } from '../guess.ts';
import { defaults, choice,details,row,type Lab } from './gate-lab.ts';
export function fundamental(d:number){for(let y=1;;y++){const x=Math.sqrt(1+d*y*y);if(Number.isInteger(x))return [BigInt(x),BigInt(y)] as const;}}
export const lab:Lab={controls:[choice('D','Nonsquare D',['2','3','5','6','7','13']),choice('k','Unit power',['1','2','3','4'])],run:v=>{
 const d=+v.D,D=BigInt(d),[u,w]=fundamental(d),log=Math.log(Number(u)+Number(w)*Math.sqrt(d));let x=1n,y=0n;
 return Array.from({length:+v.k},(_,i)=>{[x,y]=[x*u+D*y*w,x*w+y*u];return details('Power '+(i+1),'The pair remains an exact integer solution; the natural logarithm is approximate.',[row('x',String(x)),row('y',String(y)),row('x² − Dy²',String(x*x-D*y*y)),row('ln(x+y√D)',(i+1)*log),row('Fundamental ln period',log)]);});}};

const choices=['0','1','2'] as const;
export const guess=makeGuess({question:'At D = 2, what is the norm x² − 2y² of the first positive solution?',choices,answer:choices.findIndex(x=>x===lab.run(defaults(lab))[0].rows!.find(r=>r.label==='x² − Dy²')?.value),why:'The starting pair is x = 3, y = 2. Its norm is 9 − 8 = 1, and every power keeps that norm.'});
