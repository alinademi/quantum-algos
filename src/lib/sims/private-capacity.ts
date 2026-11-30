import { makeGuess } from '../guess.ts';
import { defaults, runMathLab, type MathLab } from './math-lab.ts';

const row=(label:string,value:string|number)=>({label,value:String(value)});
const fmt=(x:number)=>String(Number(x.toFixed(9)));
export const mathLab:MathLab={
  controls:[{key:"e",label:"Erasure probability",initial:"0.25",options:[{"value": "0", "label": "0"}, {"value": "0.25", "label": "0.25"}, {"value": "0.5", "label": "0.5"}, {"value": "0.75", "label": "0.75"}, {"value": "1", "label": "1"}]}],
  run:v=>{
const e=+v.e,b=1-e,env=e,q=Math.max(0,b-env);
    return [row('Encoding','Equiprobable orthogonal bits, flagged qubit erasure'),row('I(X:B)',fmt(b)),row('I(X:E)',fmt(env)),row('Private information difference',fmt(b-env)),row('Unassisted private capacity',fmt(q)),row('Unassisted quantum capacity',fmt(q)),row('Unassisted classical capacity',fmt(b)),row('Erasure two-way key capacity (1−e)',fmt(b)),row('Precision','Rates in bits/use (quantum in qubits/use), rounded to nine decimals.')];
  },
};
const choices=["1/2 bit/use", "3/4 bit/use", "1/4 bit/use"] as const;
const starting=runMathLab(mathLab,defaults(mathLab));
export const guess=makeGuess({
  question:"At erasure chance 1/4, what is the unassisted private capacity?",choices,answer:choices.findIndex(x=>x===(+starting.find(r=>r.label==='Unassisted private capacity')!.value===.5?'1/2 bit/use':'3/4 bit/use')),
  why:"Bob gets 3/4 of a bit per use and Eve 1/4. In this degradable channel the difference is the private capacity.",
});
