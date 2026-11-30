import { makeGuess } from '../guess.ts';
import { defaults, runMathLab, type MathLab } from './math-lab.ts';

const row=(label:string,value:string|number)=>({label,value:String(value)});
const fmt=(x:number)=>String(Number(x.toFixed(9)));
export const mathLab:MathLab={
  controls:[{key:"f",label:"Input Bell fidelity",initial:"0.75",options:[{"value": "0.25", "label": "0.25"}, {"value": "0.5", "label": "0.5"}, {"value": "0.6", "label": "0.6"}, {"value": "0.75", "label": "0.75"}, {"value": "0.9", "label": "0.9"}, {"value": "1", "label": "1"}]}],
  run:v=>{
const f=+v.f,q=(1-f)/3,p=(f+q)**2+4*q*q,kept=(f*f+q*q)/p;
    return [row('Input pairs','Two independent Bell-diagonal pairs, each (F,q,q,q)'),row('Pass probability',fmt(p)),row('Kept Bell fidelity',fmt(kept)),row('Expected kept pairs per input pair',fmt(p/2)),row('Fidelity improves?',kept>f+1e-12?'Yes':'No'),row('Precision','Rounded to nine decimal places.')];
  },
};
const choices=["Yes", "No"] as const;
const starting=runMathLab(mathLab,defaults(mathLab));
export const guess=makeGuess({
  question:"Will accepted pairs from F = 3/4 have a higher fidelity?",choices,answer:choices.indexOf(starting.find(r=>r.label==='Fidelity improves?')!.value as typeof choices[number]),
  why:"At 3/4, the pass check raises fidelity to about 0.7885, discarding failures. The 1/2 threshold does not improve.",
});
