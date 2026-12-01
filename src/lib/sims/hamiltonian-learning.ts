import { makeGuess } from '../guess.ts';
import { choice,distribution,row,type Lab } from './gate-lab.ts';
export const lab:Lab={controls:[choice('omega','Hidden frequency',['1','2','3','5']),choice('t','Probe duration',['1','0.5','2','3','4','8']),choice('axis','Readout',['X','Y'])],run:v=>{
 if(!lab.controls.every(c=>c.options.some(o=>o.value===v[c.key])))throw new RangeError('unknown Hamiltonian learning setting');
 const omega=+v.omega,t=+v.t,theta=omega*t,x=Math.cos(theta),y=Math.sin(theta),m=v.axis==='X'?x:y;
 // The shortest probe is unambiguous for the configured frequency range.
 // With exact means, each longer probe chooses the alias nearest the previous estimate.
 const durations=[.5];while(durations.at(-1)!*2<t)durations.push(durations.at(-1)!*2);
 if(t>durations.at(-1)!)durations.push(t);
 let estimate=0;
 for(const dt of durations){const phase=Math.atan2(Math.sin(omega*dt),Math.cos(omega*dt));
  estimate=(phase+2*Math.PI*Math.round((estimate*dt-phase)/(2*Math.PI)))/dt;}
 return [{...distribution('Probe outcomes','Start in |+⟩ and evolve under ωZ/2. Shots sample only the selected final-duration Pauli. The multi-time estimate uses both exact means at every duration, not sampled data.',
 ['+1','−1'],[(1+m)/2,(1-m)/2],[row('Ideal X mean',x),row('Ideal Y mean',y),row('Principal frequency (from ideal means)',Math.atan2(y,x)/t),
 row('Multi-time probe durations',durations.join(', ')),row('Unwrapped frequency (from ideal means)',estimate),
 row('Total wait for one X and one Y probe per duration',2*durations.reduce((s,d)=>s+d,0)),
 row('Frequency resolution scale for 0.1 rad final phase error',.1/t)]),estimate:{label:v.axis+' mean',values:[1,-1]},start:'|+⟩ probe'}];}};

const aliasExample=lab.run({omega:'5',t:'1',axis:'X'})[0].rows!;
export const guess=makeGuess({question:'With hidden frequency 5 and duration 1, which ideal estimate recovers 5?',choices:['Principal estimate only','Multi-time estimate only','Both estimates'],answer:Number(aliasExample.find(r=>r.label==='Principal frequency (from ideal means)')!.value)===5?2:Number(aliasExample.find(r=>r.label==='Unwrapped frequency (from ideal means)')!.value)===5?1:0,why:'Choose frequency 5 and duration 1. The 0.5 probe removes the ambiguity that wraps the principal phase.'});
