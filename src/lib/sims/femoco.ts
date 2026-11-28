import { choice,details,row,type Lab } from './gate-lab.ts';
export const lab:Lab={controls:[choice('g','Illustrative resource count',['1000000000','100000000000','100000000000000']),choice('rate','Illustrative supply per second',['1000','10000','1000000'])],run:v=>{
 const g=+v.g,r=+v.rate;return [details('Throughput-only bound','No pipeline stalls, other bottlenecks or physical qubit estimate are included. These are hypothetical inputs.',[row('Resource units',g),row('Units per second',r),row('Seconds',g/r),row('Days',g/r/86400)])];}};
