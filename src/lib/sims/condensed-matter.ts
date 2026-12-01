import { makeGuess } from '../guess.ts';
import { X,Y,Z,kron,add,scale,basis,probs } from '../quantum.ts';
import { choice,stateStep,row,type Lab } from './gate-lab.ts';
import { evolve } from './algorithm-walks.ts';
export const lab:Lab={controls:[choice('J','Exchange J',['1','-1','0','2']),choice('t','Time',['1','0','0.5','2','3'])],run:v=>{
 const J=+v.J,t=+v.t;if(![1,-1,0,2].includes(J)||![1,0,.5,2,3].includes(t))throw new RangeError('unsupported menu');const xx=kron(X,X),yy=kron(Y,Y),zz=kron(Z,Z),h=xx.map((r,i)=>r.map((x,j)=>scale(add(add(x,yy[i][j]),zz[i][j]),J/4))),s=evolve(h,basis(2,1),t);return [{...stateStep('Spin exchange','Start in |01⟩, evolve under isotropic two-spin coupling.',s,[row('Probability of |10⟩',probs(s)[2]),row('Analytic prediction',Math.sin(J*t/2)**2)]),start:'|01⟩'}];}};

const q=probs(lab.run({J:'0',t:'3'})[0].state!)[2];
export const guess=makeGuess({question:'With exchange J = 0 and time 3, what is the transfer probability?',choices:['0%','50%','100%'],answer:[0,.5,1].indexOf(q),why:'Set exchange J to 0 and time to 3. With no interaction the starting state |01⟩ does not change.'});
