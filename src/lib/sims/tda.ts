import { makeGuess } from '../guess.ts';
import { defaults } from './gate-lab.ts';
import { choice,details,row,type Lab } from './gate-lab.ts';
export function rank(m:number[][]){const a=m.map(r=>[...r]);let r=0;for(let j=0;j<(a[0]?.length??0)&&r<a.length;j++){const i=a.findIndex((v,k)=>k>=r&&Math.abs(v[j])>1e-10);if(i<0)continue;[a[r],a[i]]=[a[i],a[r]];const d=a[r][j];a[r]=a[r].map(x=>x/d);for(let k=r+1;k<a.length;k++){const q=a[k][j];a[k]=a[k].map((x,l)=>x-q*a[r][l]);}r++;}return r;}
export const lab:Lab={controls:[choice('complex','Complex',['path','triangle boundary','filled triangle'])],run:v=>{
 const e=v.complex==='path'?2:3,f=v.complex==='filled triangle',b1=[[-1,0,-1],[1,-1,0],[0,1,1]].map(r=>r.slice(0,e)),b2=Array.from({length:e},(_,i)=>f?[[1],[1],[-1]][i]:[]),r1=rank(b1),r2=rank(b2);
 return [details('Boundary matrices','Edges oriented 0→1, 1→2 and optionally 0→2.',[...b1.map((x,i)=>row('∂1 row '+i,x.join(' '))),...b2.map((x,i)=>row('∂2 row '+i,x.join(' ')||'no face'))]),details('Homology','Classical rank elimination over the reals.',[row('Rank ∂1',r1),row('Rank ∂2',r2),row('β0',3-r1),row('β1',e-r1-r2)])];
}};

const steps = lab.run({...defaults(lab), ...{"complex":"filled triangle"}});
export const guess = makeGuess({
 question: "For a filled triangle, what is the first Betti number?",
 choices: ["0","1","2"],
 answer: Number(steps.at(-1)!.rows![3].value)===0?0:-1,
 why: "The cycle becomes the boundary of the face.",
});
