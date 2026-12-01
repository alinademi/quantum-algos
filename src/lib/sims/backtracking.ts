import { makeGuess } from '../guess.ts';
import { choice,details,row,type Lab } from './gate-lab.ts';
export const lab:Lab={controls:[choice('depth','Binary tree depth',['4','6','8','10']),choice('max','Maximum ones in a prefix',['1','2','3','4'])],run:v=>{
 const D=+v.depth,k=+v.max,counts=[1];let layer=[''];let visited=1;
 for(let i=1;i<=D;i++){const next=layer.flatMap(x=>[x+'0',x+'1']);visited+=next.length;layer=next.filter(x=>x.replaceAll('0','').length<=k);counts.push(layer.length);}
 return [details('Pruned tree benchmark','Count all visited candidates including rejected boundary vertices. These are classical counts.',[row('Accepted prefixes at each depth',counts.join(', ')),row('Visited vertices T',visited),row('Depth D',D),row('Unpruned vertices',2**(D+1)-1),row('Quantum detection scale √(TD)',Math.sqrt(visited*D)),row('Full valid leaves',layer.length)])];}};

export const guess=makeGuess({question:'With depth 4 and at most 1 one per prefix, how many vertices are visited, including rejected ones?',choices:['5','15','21','31'],answer:['5','15','21','31'].indexOf(lab.run({depth:'4',max:'1'})[0].rows!.find(r=>r.label==='Visited vertices T')!.value),why:'Depth 4 and limit 1 give accepted counts 1, 2, 3, 4, 5. Visit the root and both candidates of each accepted internal prefix.'});
