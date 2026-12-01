import { makeGuess } from '../guess.ts';
import { choice,details,row,type Lab } from './gate-lab.ts';
export function throughput(g:number,r:number){
 if(!Number.isSafeInteger(g)||g<=0||!Number.isFinite(r)||r<=0)throw new RangeError('invalid resource budget or rate');
 return {seconds:g/r,days:g/r/86400};
}
export const lab:Lab={controls:[choice('g','Published gate budget',[['100000000000000','2017: 10¹⁴ T gates'],['5300000000','2021: 5.3B Toffolis'],['32000000000','2021: 32B Toffolis']]),choice('rate','Illustrative supply per second',['1000','10000','1000000'])],run:v=>{
 const g=+v.g,r=+v.rate;if(![1e14,5.3e9,3.2e10].includes(g)||![1e3,1e4,1e6].includes(r))throw new RangeError('unsupported menu');const cost=throughput(g,r),unit=g===1e14?'T gates':(g===5.3e9||g===3.2e10?'Toffoli gates':'resource units');return [details('Throughput-only bound','No pipeline stalls, other bottlenecks or physical qubit estimate are included. The selected gate budget is a literature estimate; the supply rate is hypothetical.',[row('Gate type',unit),row('Resource units',g),row('Units per second',r),row('Seconds',cost.seconds),row('Days',cost.days)])];}};

const choices=['100000000000000','100000000000','100000000'] as const;
const answer=lab.run({g:'100000000000000',rate:'1000'})[0].rows?.find(r=>r.label==='Seconds')?.value;
export const guess=makeGuess({
 question:'At the starting budget of 10¹⁴ T gates and 1000 gates per second, how many seconds is the throughput-only bound?',
 choices,answer:choices.findIndex(x=>x===answer),
 why:'At the starting settings the rate is hypothetical. Dividing 10¹⁴ by 1000 gives 10¹¹ seconds.',
});
