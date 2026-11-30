import { makeGuess } from '../guess.ts';
import { defaults, runMathLab, type MathLab } from './math-lab.ts';

const row=(label:string,value:string|number)=>({label,value:String(value)});
const fmt=(x:number)=>String(Number(x.toFixed(9)));
export const mathLab:MathLab={
  controls:[{key:"e",label:"Erasure probability e",initial:"0.25",options:[{"value": "0", "label": "0"}, {"value": "0.25", "label": "0.25"}, {"value": "0.5", "label": "0.5"}, {"value": "0.75", "label": "0.75"}, {"value": "1", "label": "1"}]}],
  run:v=>{
const e=+v.e;
    return [row('Channel','Qubit erasure; flag is distinct from |0⟩ and |1⟩'),row('Input ensemble','Orthogonal |0⟩ and |1⟩, equal odds'),row('Survival probability',fmt(1-e)),row('Input entropy (bits)',1),row('Conditional message entropy (bits)',fmt(e)),row('Mutual information (bits/use)',fmt(1-e)),row('Classical capacity (bits/use)',fmt(1-e)),row('Precision','Rounded to nine decimal places.')];
  },
};
const choices=["3/4 bit/use", "1/4 bit/use", "1 bit/use"] as const;
const starting=runMathLab(mathLab,defaults(mathLab));
export const guess=makeGuess({
  question:"What is the asymptotic bit rate for erasure chance 1/4?",choices,answer:choices.findIndex(x=>x.startsWith(+starting.find(r=>r.label==='Classical capacity (bits/use)')!.value===.75?'3/4':(+starting.find(r=>r.label==='Classical capacity (bits/use)')!.value===.25?'1/4':'1 bit'))),
  why:"Three quarters of the independent uses deliver their qubit. The erasure flag tells the receiver where a code needs to recover information.",
});
