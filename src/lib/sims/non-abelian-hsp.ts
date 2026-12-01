import { makeGuess } from '../guess.ts';
import { choice,distribution,row,type Lab } from './gate-lab.ts';
export const lab:Lab={controls:[choice('H','Hidden subgroup',['Identity only','Reflection 0','Reflection 1','Reflection 2'])],run:v=>{
 if(!['Identity only','Reflection 0','Reflection 1','Reflection 2'].includes(v.H))throw Error('Unsupported S3 subgroup.');
 const reflection=v.H!=='Identity only',h=reflection?2:1;
 // Characters of identity and a transposition in the trivial, sign and standard irreps of S3.
 const d=[1,1,2],chi=[1,-1,0],p=d.map((x,i)=>x*(x+(reflection?chi[i]:0))/6);
 return [distribution('Weak Fourier measurement','The representation name alone does not distinguish conjugate reflection subgroups.', ['Trivial','Sign','Standard (dimension 2)'],p,[row('Group size',6),row('Subgroup size',h),row('Cosets',6/h),row('Selected subgroup',v.H)])].map(step=>({...step,start:'uniform coset state for subgroup '+v.H}));}};

const choices=['0%','About 17%','About 33%'];
export const guess=makeGuess({question:'For Reflection 0, what is the probability of the sign representation?',choices,answer:Math.round(6*lab.run({H:'Reflection 0'})[0].distribution!.p[1]),why:'Select Reflection 0. The sign representation changes sign under this reflection, so its two coset terms cancel and the ideal chance is zero.'});
