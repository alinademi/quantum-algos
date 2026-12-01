import { makeGuess } from '../guess.ts';
import { choice,row,type Lab } from './gate-lab.ts';
import { searchSteps } from './algorithm-search.ts';
export const values=[9,4,6,1,8,3,1,7];
export const lab:Lab={controls:[choice('i','Current candidate index',values.map((x,i)=>[String(i),i+' (value '+x+')'])),choice('j','Grover rounds',['1','0','2','3','4'])],run:v=>{
 const i=+v.i;if(!/^\d+$/.test(v.i)||!Number.isInteger(i)||i<0||i>=values.length||!['0','1','2','3','4'].includes(v.j))throw Error('invalid minimum-finding setting');
 const steps=searchSteps(8,values.flatMap((x,k)=>x<values[i]?[k]:[]),+v.j);
 steps[0].rows!.push(row('Values by index',values.join(', ')),row('Current threshold',values[i]));return steps;}};

const marked=lab.run({i:'5',j:'1'})[0].rows!.find(r=>r.label==='Marked indices')!.value;
export const guess=makeGuess({question:'The current candidate is index 5, value 3. Which indices are marked as better?',choices:['3, 6','3, 5, 6','Only 3'],answer:['3, 6','3, 5, 6','Only 3'].indexOf(marked),why:'Choose index 5. Indices 3 and 6 have value 1, strictly below 3. Both minima are marked.'});
