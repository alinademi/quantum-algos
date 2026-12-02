import { makeGuess } from '../guess.ts';
import { c,expi,mul,add,scale,abs,type C } from '../quantum.ts';
import { choice,complex,deg,details,row,type Lab } from './gate-lab.ts';
export function bracket(n:number,phi:number){const A=expi(phi),Ai=expi(-phi),delta=c(-2*Math.cos(2*phi));let u=c(1),v=c(0);for(let j=0;j<n;j++)[u,v]=[mul(u,A),add(mul(u,Ai),mul(v,add(A,mul(Ai,delta))))];const b=add(mul(delta,u),v),jones=mul(scale(expi(-3*n*phi),(-1)**n),b);return {u,v,b,jones};}
export const lab:Lab={controls:[choice('n','Positive braid crossings',['1','2','3','4','5']),choice('phi','Argument of A (degrees)',['0','15','30','45','60','72','90'])],run:v=>{
 const n=+v.n,phi=deg(v.phi),r=bracket(n,phi);return [details('Braid algebra','Compute the two coefficients in the basis I and e.',[row('Coefficient of I',complex(r.u)),row('Coefficient of e',complex(r.v)),row('Loop factor',-2*Math.cos(2*phi))]),details('Trace closure','Classical bracket evaluation followed by writhe normalization.',[row('Closure type',n%2?'knot':'two-component link'),row('Bracket',complex(r.b)),row('t = A⁻⁴',complex(expi(-4*phi))),row('Jones value',complex(r.jones)),row('Magnitude',abs(r.jones))])];
}};

const one = bracket(1,deg('15')).jones;
export const guess = makeGuess({question:'For one positive crossing at phase 15°, what is the writhe-corrected Jones value?',choices:['0','1','−1'],answer:[0,1,-1].findIndex(x=>Math.abs(one.re-x)<1e-10&&Math.abs(one.im)<1e-10),why:'The trace closure of a single crossing is an unknot. Writhe normalization gives Jones value one.'});
