import { makeGuess } from '../guess.ts';
import { defaults, runMathLab, type MathLab } from './math-lab.ts';

const row=(label:string,value:string|number)=>({label,value:String(value)});
const fmt=(x:number)=>String(Number(x.toFixed(9)));
export const mathLab:MathLab={
  controls:[{key:"p",label:"Bell fraction",initial:"0.5",options:[{"value": "0", "label": "0"}, {"value": "0.25", "label": "0.25"}, {"value": "0.5", "label": "0.5"}, {"value": "0.75", "label": "0.75"}, {"value": "1", "label": "1"}]}],
  run:v=>{
const p=Number(v.p),f=(1+3*p)/4,w=.5-f;
    return [row('State','p |Φ+⟩⟨Φ+| + (1−p) I/4'),row('XX',fmt(p)),row('YY',fmt(-p)),row('ZZ',fmt(p)),row('Bell fidelity',fmt(f)),row('Witness expectation',fmt(w)),row('Witness certifies entanglement?',w<0?'Yes':'No'),row('Precision','Rounded to nine decimal places.')];
  },
};
const choices=["Yes", "No"] as const;
const starting=runMathLab(mathLab,defaults(mathLab));
export const guess=makeGuess({
  question:"At Bell fraction 1/2, does the witness certify entanglement?",choices,answer:choices.indexOf(starting.find(r=>r.label==='Witness certifies entanglement?')!.value as typeof choices[number]),
  why:"The fidelity is 5/8, above the separable limit 1/2. Set the Bell fraction to 1/4 to see a witness that cannot certify it.",
});
