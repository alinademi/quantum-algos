import { makeGuess } from '../guess.ts';
import { expi } from '../quantum.ts';
import { choice,distribution,row,type Lab } from './gate-lab.ts';

// The displayed phase choices and fit candidates are exact multiples of 1/1000 turn.
// Reduce the integer product before converting to radians; exact octants stay exact.
function gridSignal(k:number,j:number){
 const r=((k*j)%1000+1000)%1000;
 const z=expi(r%125===0?(r/125)*(Math.PI/4):2*Math.PI*r/1000);
 return {k,x:z.re,y:z.im};
}
export function fitPhase(signals:{k:number,x:number,y:number}[]){
 let best=0,loss=Infinity;
 for(let j=0;j<1000;j++){const e=signals.reduce((sum,{k,x,y})=>{const z=gridSignal(k,j);return sum+(z.x-x)**2+(z.y-y)**2;},0);
  if(e<loss){loss=e;best=j/1000;}}
 return {phase:best,loss};
}
export const lab:Lab={controls:[choice('phi','Eigenphase',['0.11','0.25','0.375','0.7']),choice('k','Controlled power',['1','2','4','8','16']),choice('axis','Readout',['X','Y'])],run:v=>{
 const k=+v.k,j=Math.round(+v.phi*1000),powers=Array.from({length:Math.log2(k)+1},(_,i)=>2**i),signals=powers.map(k=>gridSignal(k,j)),fit=fitPhase(signals),z=signals.at(-1)!,x=v.axis==='X'?z.x:z.y;
 return [{...distribution('Ramsey outcomes','Probe readout after controlled evolution of an eigenstate.', ['+1','−1'],[(1+x)/2,(1-x)/2],[row('Mean',x),row('Base-U evolution multiplier',k),row('Powers used in ideal joint fit',powers.join(', ')),row('Single-power phase aliases (both quadratures)',k),row('Phase from ideal joint fit (turns)',fit.phase),row('Fit squared residual',fit.loss===0?'0':fit.loss.toExponential(4))]),estimate:{label:v.axis+' mean',values:[1,-1]}}].map(step=>({...step,start:'probe |+⟩ with target eigenphase '+v.phi+' turns'}));}};
export const guess=makeGuess({question:'For phase 0.25 turns, power 4 and X readout, what is the +1 probability?',choices:['0','1/2','1'],answer:[0,.5,1].indexOf(lab.run({phi:'0.25',k:'4',axis:'X'})[0].distribution!.p[0]),why:'Four base turns of 0.25 give one full turn. The probe is back in the X +1 eigenstate.'});
