import { makeGuess } from '../guess.ts';
import { defaults, runMathLab, type MathLab } from './math-lab.ts';

const row=(label:string,value:string|number)=>({label,value:String(value)});
export const mathLab:MathLab={
  controls:[{key:"n",label:"Qubits",initial:"10",options:[{"value": "4", "label": "4"}, {"value": "10", "label": "10"}, {"value": "20", "label": "20"}, {"value": "30", "label": "30"}, {"value": "40", "label": "40"}]},
    {key:"bytes",label:"Bytes per complex entry",initial:"16",options:[{"value": "8", "label": "8"}, {"value": "16", "label": "16"}]}],
  run:v=>{
const n=+v.n,bytes=+v.bytes,entries=2**n;
    return [row('Qubits',n),row('Complex amplitudes',entries),row('Storage bytes',entries*bytes),row('Growth on adding one qubit','Twice as many entries'),row('Meaning','One full state-vector representation, not a classical lower bound')];
  },
};
const choices=["10", "100", "1024"] as const;
const starting=runMathLab(mathLab,defaults(mathLab));
export const guess=makeGuess({
  question:"For the starting 10 qubits, how many complex entries does a full state vector have?",choices,answer:choices.findIndex(x=>x===starting.find(r=>r.label==='Complex amplitudes')?.value),
  why:"Ten qubits have 2¹⁰ = 1024 basis states. Other simulations need not store a full vector.",
});
