import { choice,details,row,type Lab } from './gate-lab.ts';
export const lab:Lab={controls:[choice('depth','Binary tree depth',['4','6','8','10']),choice('max','Maximum ones in a prefix',['1','2','3','4'])],run:v=>{
 const D=+v.depth,k=+v.max,counts=[1];let layer=[''];let visited=1;
 for(let i=1;i<=D;i++){const next=layer.flatMap(x=>[x+'0',x+'1']);visited+=next.length;layer=next.filter(x=>x.replaceAll('0','').length<=k);counts.push(layer.length);}
 return [details('Pruned tree benchmark','Count all visited candidates including rejected boundary vertices. These are classical counts.',[row('Accepted prefixes at each depth',counts.join(', ')),row('Visited vertices T',visited),row('Depth D',D),row('Unpruned vertices',2**(D+1)-1),row('Quantum detection scale √(TD)',Math.sqrt(visited*D)),row('Full valid leaves',layer.length)])];}};
