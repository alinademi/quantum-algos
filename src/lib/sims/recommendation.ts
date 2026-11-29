import { choice,distribution,row,type Lab } from './gate-lab.ts';
export const lab:Lab={controls:[choice('u','User preferences',['1,0','0,1','1,1','1,-1','-1,1'])],run:v=>{
 const [a,b]=v.u.split(',').map(Number),scores=[a,b,a+b,a-b],norm=scores.reduce((s,x)=>s+x*x,0);return [distribution('Squared-score samples','Explicit classical factor multiplication, then squared-norm normalization.',['A','B','C','D'],scores.map(x=>x*x/norm),scores.map((x,i)=>row('Signed score '+'ABCD'[i],x)))].map(step=>({...step,start:'classical user vector ('+v.u+'); normalize the resulting score row'}));
}};
