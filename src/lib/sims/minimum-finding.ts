import { choice,row,type Lab } from './gate-lab.ts';
import { searchSteps } from './algorithm-search.ts';
export const values=[9,4,6,1,8,3,1,7];
export const lab:Lab={controls:[choice('i','Current candidate index',values.map((x,i)=>[String(i),i+' (value '+x+')'])),choice('j','Grover rounds',['1','0','2','3','4'])],run:v=>{
 const i=+v.i,steps=searchSteps(8,values.flatMap((x,k)=>x<values[i]?[k]:[]),+v.j);
 steps[0].rows!.push(row('Values by index',values.join(', ')),row('Current threshold',values[i]));return steps;}};
