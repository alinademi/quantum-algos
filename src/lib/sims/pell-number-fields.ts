import { choice,details,row,type Lab } from './gate-lab.ts';
export function fundamental(d:number){for(let y=1;;y++){const x=Math.sqrt(1+d*y*y);if(Number.isInteger(x))return [BigInt(x),BigInt(y)] as const;}}
export const lab:Lab={controls:[choice('D','Nonsquare D',['2','3','5','6','7','13']),choice('k','Unit power',['1','2','3','4'])],run:v=>{
 const d=+v.D,D=BigInt(d),[u,w]=fundamental(d),log=Math.log(Number(u)+Number(w)*Math.sqrt(d));let x=1n,y=0n;
 return Array.from({length:+v.k},(_,i)=>{[x,y]=[x*u+D*y*w,x*w+y*u];return details('Power '+(i+1),'The pair remains an exact integer solution; the log is an approximate real number.',[row('x',String(x)),row('y',String(y)),row('x² − Dy²',String(x*x-D*y*y)),row('log(x+y√D)',(i+1)*log),row('Fundamental log period',log)]);});}};
