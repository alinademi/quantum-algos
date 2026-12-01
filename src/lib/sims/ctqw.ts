import { makeGuess } from '../guess.ts';
import { probs } from '../quantum.ts';
import { choice,distribution,row,type Lab } from './gate-lab.ts';
import { graph,evolve,vertex } from './algorithm-walks.ts';
import { range } from './algorithm-fourier.ts';
export const lab:Lab={controls:[choice('n','Vertices',['4','2','6','8']),choice('graph','Graph',['Path','Cycle','Complete']),choice('time','Time',['1','0','0.5','2','3'])],run:v=>{
 const n=+v.n,h=graph(n,v.graph),s=evolve(h,vertex(n,0),+v.time);
 return [distribution('Vertex probabilities','Numerical adjacency-Hamiltonian evolution from vertex 0.',range(n).map(String),probs(s),[row('Time',+v.time),row('Graph',v.graph),row('Probability at start',probs(s)[0])])];}};

export const guess=makeGuess({question:'On two connected vertices at time 1, which vertex is more probable?',choices:['Start vertex 0','Other vertex 1','Both equally likely'],answer:(()=>{const p=lab.run({n:'2',graph:'Path',time:'1'})[0].distribution!.p;return p[0]>p[1]?0:p[1]>p[0]?1:2;})(),why:'On the 2-vertex path at time 1, sin²(1) exceeds cos²(1). The other vertex is more likely.'});
