import { choice,distribution,row,details,type Lab } from './gate-lab.ts';
export const lab:Lab={controls:[choice('p','Switch probability',['0.01','0.05','0.1','0.25','0.5']),choice('t','Classical steps',['0','1','5','10','50'])],run:v=>{
 const p=+v.p,lambda=1-2*p,gap=2*p,phase=2*Math.acos(lambda),a=(1+lambda**+v.t)/2;return [distribution('Classical walk from state 0','After the chosen number of steps.',['0','1'],[a,1-a],[row('Classical spectral gap',gap),row('Distance from stationary distribution',Math.abs(a-.5))]),details('Quantum reflection-product spectrum','Nontrivial eigenphase magnitude in radians; the walk itself is not a mixing process.',[row('Phase gap',phase),row('Phase gap / √classical gap',phase/Math.sqrt(gap))])];
}};
