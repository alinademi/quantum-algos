import { makeGuess } from '../guess.ts';
import { defaults, runMathLab, type MathLab } from './math-lab.ts';

const row=(label:string,value:string|number)=>({label,value:String(value)});
export const mathLab:MathLab={
  controls:[{key:"n",label:"Address bits",initial:"8",options:[{"value": "4", "label": "4"}, {"value": "8", "label": "8"}, {"value": "12", "label": "12"}, {"value": "16", "label": "16"}]},
    {key:"q",label:"Quantum call cost in classical units",initial:"20",options:[{"value": "1", "label": "1"}, {"value": "4", "label": "4"}, {"value": "20", "label": "20"}, {"value": "100", "label": "100"}]}],
  run:v=>{
const n=+v.n,q=+v.q,N=2**n,Q=2**(n/2);
    return [row('Input length (bits)',n),row('Item count',N),row('Quadratic query proxies',N+' vs '+Q),row('Other polynomial proxies',n**3+' vs '+n),row('Exponential vs linear proxies',N+' vs '+n),row('No-saving example',n+' vs '+n),row('Growth, not one size','A single equal count or crossover does not identify the growth class; compare increasing n.'),row('Classical modeled cost',N),row('Quantum modeled cost',q*Q),row('Lower modeled cost',q*Q<N?'Quantum':q*Q>N?'Classical':'Equal')];
  },
};
const choices=["Quantum", "Classical", "Equal"] as const;
const starting=runMathLab(mathLab,defaults(mathLab));
export const guess=makeGuess({
  question:"At 8 address bits and cost 20 per quantum call, which growth-proxy cost is lower?",choices,answer:choices.findIndex(x=>x===starting.find(r=>r.label==='Lower modeled cost')?.value),
  why:"At the starting setting, 256 classical units are less than 16 times 20 = 320 quantum units.",
});
