import { choice,details,row,type Lab } from './gate-lab.ts';
import { subsets } from './algorithm-walks.ts';
export const lab:Lab={controls:[choice('r','Subset size',['2','3','4','5','6']),choice('pattern','Duplicate pattern',['One pair','Two pairs','All distinct'])],run:v=>{
 const N=8,r=+v.r,values=v.pattern==='One pair'?[0,0,2,3,4,5,6,7]:v.pattern==='Two pairs'?[0,0,2,2,4,5,6,7]:[0,1,2,3,4,5,6,7],all=subsets(N,r),marked=all.filter(x=>new Set(x.map(i=>values[i])).size<x.length);
 return [details('Johnson-graph marks','Each r-subset is a vertex; one update swaps one index.',[row('List',values.join(', ')),row('Vertices',all.length),row('Marked vertices',marked.length),row('Marked fraction',marked.length/all.length),row('Neighbors per vertex',r*(N-r)),row('Nonlazy spectral gap',N/(r*(N-r))),row('Example marked subset',marked[0]?.join(', ')??'none')])];}};
