import { choice,distribution,row,type Lab } from './gate-lab.ts';
export const lab:Lab={controls:[choice('r','Squeezing magnitude',['0.5','0','0.25','1','1.5','2'])],run:v=>{
 const r=+v.r,t=Math.tanh(r)**2,N=8,p=[1/Math.cosh(r)];for(let n=1;n<=N;n++)p.push(p[n-1]*(2*n-1)/(2*n)*t);
 const tail=Math.max(0,1-p.reduce((s,x)=>s+x,0));return [distribution('Single-mode photon counts','Exact even-number probabilities; all odd numbers have probability zero.',[...p.map((_,n)=>String(2*n)),'>16'],[...p,tail],[row('Mean photon number',Math.sinh(r)**2),row('Unresolved tail',tail)])];
}};
