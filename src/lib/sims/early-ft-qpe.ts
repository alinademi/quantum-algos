import { choice,distribution,row,type Lab } from './gate-lab.ts';
export const lab:Lab={controls:[choice('phi','Eigenphase',['0.11','0.25','0.375','0.7']),choice('k','Controlled power',['1','2','4','8','16']),choice('axis','Readout',['X','Y'])],run:v=>{
 const k=+v.k,phi=+v.phi,x=(v.axis==='X'?Math.cos:Math.sin)(2*Math.PI*k*phi);return [{...distribution('Ramsey outcomes','Probe readout after controlled evolution of an eigenstate.', ['+1','−1'],[(1+x)/2,(1-x)/2],[row('Mean',x),row('Base-U evolution multiplier',k)]),estimate:{label:v.axis+' mean',values:[1,-1]}}];}};
