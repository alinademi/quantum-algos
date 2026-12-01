import { c,scale,add,probs,type Matrix } from '../quantum.ts';
import { choice,distribution,row,type Lab } from './gate-lab.ts';
import { graph,evolve } from './algorithm-walks.ts';
import { makeGuess } from '../guess.ts';
import { range,uniform } from './algorithm-fourier.ts';

// A hypercube with vertex 0 marked has permutation symmetry among its bits.
// Evolve normalized Hamming-weight shells, then distribute each shell's
// probability equally among its vertices.
function cubeSearch(n:number,multiplier:number,t:number){
 const d=Math.log2(n),weights=[1];
 for(let k=1;k<=d;k++)weights.push(weights[k-1]*(d-k+1)/k);
 const g=multiplier*weights.slice(1).reduce((s,w,k)=>s+w/(2*(k+1)),0)/n;
 const h:Matrix=weights.map((_,i)=>weights.map((_,j)=>c(i===0&&j===0?-1:
  j===i+1?-g*Math.sqrt((d-i)*(i+1)):i===j+1?-g*Math.sqrt((d-j)*(j+1)):0)));
 const shell=probs(evolve(h,weights.map(w=>c(Math.sqrt(w/n))),t));
 return {g,p:range(n).map(i=>{const k=i.toString(2).replace(/0/g,'').length;return shell[k]/weights[k];})};
}
export const lab:Lab={controls:[choice('graph','Graph',['Complete','Cycle','Hypercube']),
 choice('n','Vertices',['4','8','12'],v=>v.graph!=='Hypercube'),
 choice('cubeN','Hypercube vertices',['8','16','32'],v=>v.graph==='Hypercube'),
 choice('gamma','Hopping multiplier of graph reference rate',['1','0.5','2']),
 choice('time','Time',['Reference time','0','1','2','4','8','12','25.5'])],run:v=>{
 const cube=v.graph==='Hypercube',n=cube?+(v.cubeN??'8'):+v.n,m=+v.gamma;
 if(!['Complete','Cycle','Hypercube'].includes(v.graph)||!Number.isInteger(n)||!(cube?[8,16,32]:[4,8,12]).includes(n)||!Number.isFinite(m)||m<=0)throw new RangeError('invalid search graph, size or hopping multiplier');
 const t=v.time==='Reference time'?(cube?2*Math.sqrt(n):v.graph==='Cycle'?25.5:Math.PI*Math.sqrt(n)/2):+v.time;
 if(!Number.isFinite(t)||t<0)throw new RangeError('invalid evolution time');
 let g:number,p:number[];
 if(cube)({g,p}=cubeSearch(n,m,t));
 else {g=m*(v.graph==='Cycle'?1:1/n);if(v.graph==='Complete'&&m===1&&v.time==='Reference time')p=range(n).map(i=>+(i===0));else {const h=graph(n,v.graph).map((r,i)=>r.map((x,j)=>add(scale(x,-g),c(i===0&&j===0?-1:0))));p=probs(evolve(h,uniform(n),t));}}
 return [distribution('Marked vertex search','Vertex 0 has energy shift −1. Reference time is π√N/2 on the complete graph, 2√N on the hypercube, and an illustrative 25.5 on the cycle.',range(n).map(String),p,[row('Marked probability',p[0]),row('Time',t),row('Hopping rate',g)])];}};

export const guess=makeGuess({question:'At the reference time on the complete graph with eight vertices and multiplier 1, what happens?',choices:['About 12.5% marked probability','About 50% marked probability','About 100% marked probability'],answer:[.125,.5,1].map((p,i)=>({i,d:Math.abs(p-lab.run({graph:'Complete',n:'8',gamma:'1',time:'Reference time'})[0].distribution!.p[0])})).sort((a,b)=>a.d-b.d)[0].i,why:'Set Complete, 8 vertices, hopping multiplier 1 and Reference time. The ideal evolution transfers the uniform starting state to the marked vertex.'});
