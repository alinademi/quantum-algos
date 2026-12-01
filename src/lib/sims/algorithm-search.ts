import { c, sub, mul, scale, inner, type State } from '../quantum.ts';
import { stateStep,row,type Step } from './gate-lab.ts';
import { uniform,phaseOdds } from './algorithm-fourier.ts';
export function reflect(s:State,axis:State){const k=scale(inner(axis,s),2);return s.map((x,i)=>sub(mul(k,axis[i]),x));}
export function searchSteps(n:number,marked:number[],rounds:number):Step[]{
 const start=uniform(n),mark=new Set(marked),steps=[stateStep('Uniform input','Equal starting amplitudes.',start,[row('Marked probability',start.filter((_,i)=>mark.has(i)).length/n),row('Marked indices',marked.join(', ')||'none')])];let s=start;steps[0].start="uniform superposition over "+n+" inputs";
 // For uniform input the amplitudes are integer numerators / (N^j sqrt(N)).
 // Evolve those integers exactly; convert only for the displayed floating state.
 let numerators=Array<bigint>(n).fill(1n), denominator=1n;
 const vector=()=>{const d=Number(denominator);return numerators.map(x=>c(Number(x)/d/Math.sqrt(n)));};
 for(let k=1;k<=rounds;k++){
  numerators=numerators.map((x,i)=>mark.has(i)?-x:x);s=vector();
  steps.push(stateStep('Round '+k+': oracle','Marked amplitudes gain a minus sign.',s));
  const sum=numerators.reduce((a,b)=>a+b,0n);
  numerators=numerators.map(x=>2n*sum-BigInt(n)*x);denominator*=BigInt(n);s=vector();
  steps.push(stateStep('Round '+k+': diffusion','Reflect about the initial uniform state.',s,[row('Marked probability',Number(numerators.reduce((t,x,i)=>t+(mark.has(i)?x*x:0n),0n))/Number(denominator*denominator*BigInt(n))),row('Oracle queries',k)]));
 }
 return steps;
}
export const groverChance=(p:number,j:number)=>Math.sin((2*j+1)*Math.asin(Math.sqrt(p)))**2;
export function estimateOdds(p:number,m:number){const a=Math.asin(Math.sqrt(p))/Math.PI,b=phaseOdds(m,a),d=phaseOdds(m,1-a);return b.map((x,i)=>(x+d[i])/2);}
export const decoded=(y:number,m:number)=>Math.sin(Math.PI*y/m)**2;
