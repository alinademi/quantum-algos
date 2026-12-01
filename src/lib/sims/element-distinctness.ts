import { choice,details,row,type Lab } from './gate-lab.ts';
import { makeGuess } from '../guess.ts';
import { subsets } from './algorithm-walks.ts';
export function subsetData(r:number,pattern:string){
 const N=8;if(![2,3,4,5,6].includes(r)||!['One pair','Two pairs','All distinct'].includes(pattern))throw new RangeError('invalid subset setting');
 const values=pattern==='One pair'?[0,0,2,3,4,5,6,7]:pattern==='Two pairs'?[0,0,2,2,4,5,6,7]:[0,1,2,3,4,5,6,7],all=subsets(N,r),marks=all.map(x=>new Set(x.map(i=>values[i])).size<x.length);
 return {values,all,marks};
}
export const lab:Lab={controls:[choice('r','Subset size',['2','3','4','5','6']),choice('pattern','Duplicate pattern',['One pair','Two pairs','All distinct'])],run:v=>{
 const N=8,r=+v.r,{values,all,marks}=subsetData(r,v.pattern),marked=all.filter((_,i)=>marks[i]);
 const epsilon=marked.length/all.length,delta=N/(r*(N-r)),first=all[0],enter=Array.from({length:N},(_,i)=>i).find(i=>!first.includes(i))!,next=[...first.slice(1),enter];
 return [details('Johnson-graph marks','Each r-subset is a vertex; one update swaps one index.',[row('List',values.join(', ')),row('Vertices',all.length),row('Marked vertices',marked.length),row('Marked fraction',marked.length/all.length),row('Neighbors per vertex',r*(N-r)),row('Nonlazy spectral gap',N/(r*(N-r))),row('Example marked subset',marked[0]?.join(', ')??'none'),row('Example update',first.join(', ')+' → '+next.join(', ')),row('New value queries per cached update',1),row('Setup value queries',r),row('MNRS query scale (setup + updates)',epsilon?r+1/Math.sqrt(epsilon*delta):'no marked vertices')])];}};

export const guess=makeGuess({question:'With one duplicate pair and subsets of size 2, how many of the 28 subsets are marked?',choices:['1','2','8'],answer:[1,2,8].indexOf(subsetData(2,'One pair').marks.filter(Boolean).length),why:'Choose One pair and subset size 2. Only the subset with both duplicate indices is marked.'});
