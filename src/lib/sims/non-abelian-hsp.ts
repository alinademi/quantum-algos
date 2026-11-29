import { choice,distribution,row,type Lab } from './gate-lab.ts';
export const lab:Lab={controls:[choice('H','Hidden subgroup',['Identity only','Reflection 0','Reflection 1','Reflection 2'])],run:v=>{
 const reflection=v.H!=='Identity only',h=reflection?2:1;
 // Characters of identity and a transposition in the trivial, sign and standard irreps of S3.
 const d=[1,1,2],chi=[1,-1,0],p=d.map((x,i)=>x*(x+(reflection?chi[i]:0))/6);
 return [distribution('Weak Fourier measurement','The representation name alone does not distinguish conjugate reflection subgroups.', ['Trivial','Sign','Standard (dimension 2)'],p,[row('Group size',6),row('Subgroup size',h),row('Cosets',6/h),row('Selected subgroup',v.H)])].map(step=>({...step,start:'uniform coset state for subgroup '+v.H}));}};
