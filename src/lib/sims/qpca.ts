import { makeGuess } from '../guess.ts';
import { defaults } from './gate-lab.ts';
import { c,mul,abs,sub,expi } from '../quantum.ts';
import { choice,distribution,row,type Lab } from './gate-lab.ts';
import { phaseOdds,range } from './algorithm-fourier.ts';
// Partial SWAP on a fresh diagonal copy of rho and one initially |+> probe throughout.
export function copyEvolution(p:number,copies:number){
 const t=1,d=t/copies,co=Math.cos(d),si=Math.sin(d),factor=c(co*co,-(2*p-1)*si*co);
 let off=c(.5),pop=.5;
 for(let k=0;k<copies;k++){off=mul(off,factor);pop=co*co*pop+si*si*p;}
 const exact=mul(c(.5),expi(-t*(2*p-1)));
 return {off,pop,error:Math.hypot(pop-.5,abs(sub(off,exact)))};
}
export const lab:Lab={controls:[choice('p','First eigenvalue',['0.25','0.125','0.3','0.5','0.75']),choice('u','Eigenvector',['0','1']),choice('n','Phase bits',['2','3','4','5']),choice('copies','Fresh copies for separate |+⟩ probe',['1','4','16','64'])],run:v=>{
 const p=+v.p,phi=v.u==='0'?p:1-p,M=2**+v.n,copies=+(v.copies??'1'),probe=copyEvolution(p,copies);return [distribution('Density spectrum','A diagonal mixed state.',['0','1'],[p,1-p]),distribution('Phase estimate','Exact QPE distribution conditional on the chosen eigenstate of exp(2πiρ).',range(M).map(y=>String(y/M)),phaseOdds(M,phi),[row('Actual eigenphase',phi),row('Grid spacing',1/M),row('Separate partial-SWAP probe copies',copies),row('Probe trace distance from exact evolution (t = 1)',probe.error)])];
}};

const steps = lab.run({...defaults(lab), ...{"p":"0.25","u":"0","n":"2"}});
export const guess = makeGuess({
 question: "At p=0.25, eigenvector 0, two phase bits, which bin is certain?",
 choices: ["1","0","3"],
 answer: steps.at(-1)!.distribution!.p[1]===1?0:-1,
 why: "The phase is exactly one quarter of a turn.",
});
