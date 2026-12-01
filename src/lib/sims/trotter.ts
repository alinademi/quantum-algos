import { makeGuess } from "../guess.ts";
import { ket0,matVec,matMul,sub,abs2 } from '../quantum.ts';
import { choice,stateStep,row,fidelity,type Lab } from './gate-lab.ts';
import { twoEvolution } from './algorithm-hamiltonian.ts';
export const lab:Lab={controls:[choice('r','Slices',['1','2','4','8','16','32']),choice('t','Time',['1','0.5','2','3']),choice('method','Product formula',['First order','Second order'])],run:v=>{
 const t=+v.t,r=+v.r,dt=t/r,exact=matVec(twoEvolution(1,1,t),ket0()),a=twoEvolution(1,0,dt),b=twoEvolution(0,1,dt),h=twoEvolution(1,0,dt/2),u=v.method==='First order'?matMul(a,b):matMul(h,matMul(b,h));let s=ket0();for(let j=0;j<r;j++)s=matVec(u,s);
 return [stateStep('Exact reference','Analytic evolution under X+Z.',exact),stateStep('Product formula','Short single-term exponentials; compare the same initial state.',s,[row('Fidelity to exact state |⟨ψ|φ⟩|²',fidelity(s,exact)),row('Vector norm difference',Math.sqrt(s.reduce((n,x,i)=>n+abs2(sub(x,exact[i])),0))),row('Term exponentials (before merging)',r*(v.method==='First order'?2:3)),row('Term exponentials (after merging)',v.method==='First order'?2*r:2*r+1)])];}};

export const guess=makeGuess({question:'Choose Second order, four slices and time 1. After merging adjacent half steps, how many term exponentials remain?',choices:['8','9','12'],answer:['8','9','12'].indexOf(lab.run({method:'Second order',r:'4',t:'1'})[1].rows!.find(x=>x.label==='Term exponentials (after merging)')!.value),why:'Select four slices and Second order. Three exponentials per slice give twelve, then three neighboring pairs merge, leaving nine.'});
