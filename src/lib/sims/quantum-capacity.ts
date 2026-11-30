import { makeGuess } from '../guess.ts';
import { defaults, runMathLab, type MathLab } from './math-lab.ts';
import { entropy, binaryEntropy } from './entanglement-entropy.ts';
const row=(label:string,value:string|number)=>({label,value:String(value)});
const fmt=(x:number)=>String(Number(x.toFixed(9)));
export const mathLab:MathLab={
  controls:[{key:"e",label:"Erasure probability",initial:"0.25",options:[{"value": "0", "label": "0"}, {"value": "0.25", "label": "0.25"}, {"value": "0.5", "label": "0.5"}, {"value": "0.75", "label": "0.75"}, {"value": "1", "label": "1"}]},
    {key:"p",label:"Input population of |0⟩",initial:"0.5",options:[{"value": "0", "label": "0"}, {"value": "0.25", "label": "0.25"}, {"value": "0.5", "label": "0.5"}, {"value": "1", "label": "1"}]}],
  run:v=>{
const e=+v.e,p=+v.p,h=binaryEntropy(p),hflag=binaryEntropy(e),sb=hflag+(1-e)*h,se=hflag+e*h;
    return [row('Input','Diagonal qubit with populations (p,1−p)'),row('Receiver entropy (bits)',fmt(sb)),row('Environment entropy (bits)',fmt(se)),row('Coherent information (bits)',fmt(sb-se)),row('Quantum capacity (qubits/use)',fmt(Math.max(0,1-2*e))),row('Classical capacity (bits/use)',fmt(1-e)),row('Precision','Rounded to nine decimal places.')];
  },
};
const choices=["1/2 qubit/use", "3/4 qubit/use", "0 qubits/use"] as const;
const starting=runMathLab(mathLab,defaults(mathLab));
export const guess=makeGuess({
  question:"For erasure chance 1/4, what is the quantum capacity?",choices,answer:choices.findIndex(x=>x===(+starting.find(r=>r.label==='Quantum capacity (qubits/use)')!.value===.5?'1/2 qubit/use':+starting.find(r=>r.label==='Quantum capacity (qubits/use)')!.value===.75?'3/4 qubit/use':'0 qubits/use')),
  why:"One quarter of the inputs go to the environment instead of Bob. Coherent information on the maximally mixed input is one half.",
});
