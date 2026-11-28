import { choice,details,row,type Lab } from './gate-lab.ts';
export const lab:Lab={controls:[choice('a','Decay rate',['0.5','1','2']),choice('n','Steps over t = 1',['2','4','8','16','32'])],run:v=>{
 const a=+v.a,n=+v.n;let y=1;return Array.from({length:n+1},(_,j)=>{if(j)y*=1-a/n;let exact=Math.exp(-a*j/n);return details('Time step '+j,'Classical forward substitution in the discretized system.',[row('Time',j/n),row('Euler value',y),row('Exact value',exact),row('Absolute error',Math.abs(y-exact))]);});
}};
