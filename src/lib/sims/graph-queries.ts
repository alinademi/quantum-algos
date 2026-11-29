import { choice,details,row,type Lab } from './gate-lab.ts';
import { graph } from './algorithm-walks.ts';
import { groverChance } from './algorithm-search.ts';
import { range } from './algorithm-fourier.ts';
export const lab:Lab={controls:[choice('n','Vertices',['4','6','8']),choice('graph','Graph',['Path','Complete','Cycle','Two components']),choice('rounds','Grover neighbor-search rounds',['1','0','2','3'])],run:v=>{
 const n=+v.n,a=graph(n,v.graph==='Two components'?'Path':v.graph);if(v.graph==='Two components')a[n/2-1][n/2].re=a[n/2][n/2-1].re=0;
 const seen=new Set<number>(),edges:string[]=[],roots:number[]=[];let count=0;
 for(const u of range(n)){if(seen.has(u))continue;roots.push(u);seen.add(u);const q=[u];while(q.length){const x=q.shift()!;for(const y of range(n)){if(seen.has(y))continue;count++;if(a[x][y].re){seen.add(y);q.push(y);edges.push(x+'–'+y);}}}}
 const neighbors=range(n).slice(1).filter(y=>a[0][y].re),fraction=neighbors.length/(n-1);
 return [details('Classical exploration benchmark','Only entries actually inspected by this breadth-first search count as queries.',[row('Connected components',roots.length),row('Forest roots',roots.join(', ')),row('Forest edges',edges.join(', ')),row('Classical adjacency queries',count),row('Quantum connectivity scale n^(3/2)',n**1.5),row('Vertex 0 neighbor candidates',n-1),row('Marked neighbors',neighbors.join(', ')||'none'),row('Neighbor marked fraction',fraction),row('Ideal Grover neighbor success',groverChance(fraction,+(v.rounds??'1')))])];}};
