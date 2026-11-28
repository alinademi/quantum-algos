import { choice,details,row,type Lab } from './gate-lab.ts';
import { subsets,graph } from './algorithm-walks.ts';
import { groverChance } from './algorithm-search.ts';
export const lab:Lab={controls:[choice('graph','Graph',['Complete','Cycle','Path','Cycle plus chord']),choice('rounds','Grover rounds',['1','0','2','3','4'])],run:v=>{
 const a=graph(5,v.graph==='Cycle plus chord'?'Cycle':v.graph);if(v.graph==='Cycle plus chord')a[0][2].re=a[2][0].re=1;
 const xs=subsets(5,3),m=xs.filter(([i,j,k])=>a[i][j].re&&a[j][k].re&&a[i][k].re);
 return [details('Triangle predicate','A classical enumeration supplies the benchmark marked fraction; ideal search starts uniformly over valid triples.',[row('Triples',xs.length),row('Triangles',m.map(x=>x.join(',')).join('; ')||'none'),row('Marked fraction',m.length/xs.length),row('Ideal Grover success',groverChance(m.length/xs.length,+v.rounds))])];}};
