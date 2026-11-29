import { c, add, sub, mul, scale, inner, abs2, type State } from '../quantum.ts';
import { stateStep,row,type Step } from './gate-lab.ts';
import { range,uniform,phaseOdds } from './algorithm-fourier.ts';
export function reflect(s:State,axis:State){const k=scale(inner(axis,s),2);return s.map((x,i)=>sub(mul(k,axis[i]),x));}
export function searchSteps(n:number,marked:number[],rounds:number):Step[]{
 const start=uniform(n),mark=new Set(marked),success=(s:State)=>s.reduce((t,x,i)=>t+(mark.has(i)?abs2(x):0),0),steps=[stateStep('Uniform input','Equal starting amplitudes.',start,[row('Marked probability',success(start)),row('Marked indices',marked.join(', ')||'none')])];let s=start;steps[0].start="uniform superposition over "+n+" inputs";
 for(let k=1;k<=rounds;k++){s=s.map((x,i)=>mark.has(i)?scale(x,-1):x);steps.push(stateStep('Round '+k+': oracle','Marked amplitudes gain a minus sign.',s));s=reflect(s,start);steps.push(stateStep('Round '+k+': diffusion','Reflect about the initial uniform state.',s,[row('Marked probability',success(s)),row('Oracle queries',k)]));}
 return steps;
}
export const groverChance=(p:number,j:number)=>Math.sin((2*j+1)*Math.asin(Math.sqrt(p)))**2;
export function estimateOdds(p:number,m:number){const a=Math.asin(Math.sqrt(p))/Math.PI,b=phaseOdds(m,a),d=phaseOdds(m,1-a);return b.map((x,i)=>(x+d[i])/2);}
export const decoded=(y:number,m:number)=>Math.sin(Math.PI*y/m)**2;
