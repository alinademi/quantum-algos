import { choice,distribution,row,type Lab } from './gate-lab.ts';
// Fit both ideal quadratures over a chosen set of powers on a 0.001-turn grid.
export function fitPhase(signals:{k:number,x:number,y:number}[]){
 let best=0,loss=Infinity;
 for(let j=0;j<1000;j++){const phi=j/1000,e=signals.reduce((sum,{k,x,y})=>sum+(Math.cos(2*Math.PI*k*phi)-x)**2+(Math.sin(2*Math.PI*k*phi)-y)**2,0);
  if(e<loss){loss=e;best=phi;}}
 return {phase:best,loss};
}
export const lab:Lab={controls:[choice('phi','Eigenphase',['0.11','0.25','0.375','0.7']),choice('k','Controlled power',['1','2','4','8','16']),choice('axis','Readout',['X','Y'])],run:v=>{
 const k=+v.k,phi=+v.phi,powers=Array.from({length:Math.log2(k)+1},(_,i)=>2**i),signals=powers.map(k=>({k,x:Math.cos(2*Math.PI*k*phi),y:Math.sin(2*Math.PI*k*phi)})),fit=fitPhase(signals),x=(v.axis==='X'?Math.cos:Math.sin)(2*Math.PI*k*phi);return [{...distribution('Ramsey outcomes','Probe readout after controlled evolution of an eigenstate.', ['+1','−1'],[(1+x)/2,(1-x)/2],[row('Mean',x),row('Base-U evolution multiplier',k),row('Powers used in ideal joint fit',powers.join(', ')),row('Single-power phase aliases',k),row('Phase from ideal joint fit (turns)',fit.phase),row('Fit squared residual',fit.loss)]),estimate:{label:v.axis+' mean',values:[1,-1]}}].map(step=>({...step,start:'probe |+⟩ with target eigenphase '+v.phi+' turns'}));}};
