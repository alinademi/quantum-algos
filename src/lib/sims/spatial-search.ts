import { c,scale,add,probs } from '../quantum.ts';
import { choice,distribution,row,type Lab } from './gate-lab.ts';
import { graph,evolve } from './algorithm-walks.ts';
import { range,uniform } from './algorithm-fourier.ts';
export const lab:Lab={controls:[choice('graph','Graph',['Complete','Cycle']),choice('n','Vertices',['4','8','12']),choice('gamma','Hopping multiplier of 1/N',['1','0.5','2']),choice('time','Time',['Optimal complete-graph time','0','1','2','4'])],run:v=>{
 const n=+v.n,t=v.time.startsWith('Optimal')?Math.PI*Math.sqrt(n)/2:+v.time,g=+v.gamma/n,h=graph(n,v.graph).map((r,i)=>r.map((x,j)=>add(scale(x,-g),c(i===0&&j===0?-1:0)))),p=probs(evolve(h,uniform(n),t));
 return [distribution('Marked vertex search','Vertex 0 has energy shift −1. The same hopping rate need not work on another graph.',range(n).map(String),p,[row('Marked probability',p[0]),row('Time',t),row('Hopping rate',g)])];}};
