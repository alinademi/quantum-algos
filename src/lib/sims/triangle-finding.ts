import { makeGuess } from '../guess.ts';
import { choice,details,row,type Lab } from './gate-lab.ts';
import { subsets,graph } from './algorithm-walks.ts';
import { groverChance } from './algorithm-search.ts';
export const lab:Lab={controls:[choice('graph','Graph',['Complete','Cycle','Path','Cycle plus chord']),choice('rounds','Grover rounds',['1','0','2','3','4']),choice('scaleN','Vertices for query scaling (not the toy graph)',['100','10','1000','10000'])],run:v=>{
 if(!['Complete','Cycle','Path','Cycle plus chord'].includes(v.graph)||![0,1,2,3,4].includes(+v.rounds)||![10,100,1000,10000].includes(+(v.scaleN??'100')))throw Error('Invalid triangle lab setting');
 const a=graph(5,v.graph==='Cycle plus chord'?'Cycle':v.graph);if(v.graph==='Cycle plus chord')a[0][2].re=a[2][0].re=1;
 const xs=subsets(5,3),cache=new Map<string,number>();let checks=0;
 const edge=(i:number,j:number)=>{checks++;const key=i+','+j;if(!cache.has(key))cache.set(key,a[i][j].re);return cache.get(key)!;};
 // Read all three entries for each triple, even if one fails, to isolate reuse.
 const m=xs.filter(([i,j,k])=>edge(i,j)*edge(j,k)*edge(i,k)===1),n=+(v.scaleN??'100');
 return [details('Triangle predicate','A classical enumeration supplies the benchmark marked fraction; ideal search starts uniformly over valid triples.',[row('Triples',xs.length),row('Triangles',m.map(x=>x.join(',')).join('; ')||'none'),row('Marked fraction',m.length/xs.length),row('Ideal Grover success',groverChance(m.length/xs.length,+v.rounds)),row('Toy edge reads without caching',checks),row('Toy oracle reads with caching',cache.size),row('Scaling example vertices',n),row('Classical n² scale',n*n),row('Grover n^1.5 scale',n**1.5),row('MSS n^1.3 scale',n**1.3),row('Learning graph n^(9/7) scale',n**(9/7)),row('Le Gall n^1.25 scale',n**1.25)])];}};

export const guess=makeGuess({question:'On a five-vertex complete graph, how many triples are triangles?',choices:['5', '10', '30'],answer:['5','10','30'].indexOf(String(lab.run({graph:'Complete',rounds:'1',scaleN:'100'})[0].rows!.find(r=>r.label==='Triangles')!.value.split('; ').length)),why:'Select Complete. Every triple of distinct vertices is a triangle.'});
