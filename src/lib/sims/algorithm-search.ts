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
export const groverChance=(p:number,j:number)=>{
 if(!Number.isFinite(p)||p<0||p>1||!Number.isSafeInteger(j)||j<0)throw Error('invalid Grover parameters');
 // These rational cases have exact cardinal/cyclotomic probabilities.
 if(p===0||p===.5||p===1)return p;
 if(p===.25)return j%3===1?1:.25;
 if(p===.75)return j%3===1?0:.75;
 return Math.sin((2*j+1)*Math.asin(Math.sqrt(p)))**2;
};
export function estimateOdds(p:number,m:number){
 if(!Number.isFinite(p)||p<0||p>1||!Number.isSafeInteger(m)||m<1||!Number.isInteger(Math.log2(m)))throw Error('invalid amplitude-estimation parameters');
 if(m===1)return [1];
 let b:number[];
 // Evaluate near half from its exact grid offset, not by subtracting nearly equal angles.
 // θ−π/4 = asin(2p−1)/2. This preserves genuine near-half residuals.
 if(m>=4&&p>=.25&&p<=.75){
  const a=phaseOdds(m,Math.asin(2*p-1)/(2*Math.PI));
  b=a.map((_,i)=>a[(i+3*m/4)%m]);
 }else if(p>.75){
  // θ(p)=π/2−θ(1−p); near-one phases retain their small residual.
  const a=phaseOdds(m,-Math.asin(Math.sqrt(1-p))/Math.PI);
  b=a.map((_,i)=>a[(i+m/2)%m]);
 }else b=phaseOdds(m,p===.5?.25:Math.asin(Math.sqrt(p))/Math.PI);
 // The opposite phase is the exact mirrored distribution, including any zero bins.
 return b.map((x,i)=>(x+b[(m-i)%m])/2);
}
export const decoded=(y:number,m:number)=>{
 if(!Number.isSafeInteger(y)||!Number.isSafeInteger(m)||m<1)throw Error('invalid phase bin');
 const r=((y%m)+m)%m,k=Math.min(r,m-r);
 if(k===0)return 0;if(2*k===m)return 1;if(4*k===m)return .5;
 return Math.sin(Math.PI*k/m)**2;
};
