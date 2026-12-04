import { makeGuess } from '../guess.ts';
import { defaults, runMathLab, type MathLab } from './math-lab.ts';

const row=(label:string,value:string|number)=>({label,value:String(value)});
export const mathLab:MathLab={
  controls:[{key:"n",label:"Address bits",initial:"8",options:[{"value": "4", "label": "4"}, {"value": "8", "label": "8"}, {"value": "12", "label": "12"}, {"value": "16", "label": "16"}]},
    {key:"setup",label:"Quantum setup units",initial:"100",options:[{"value": "0", "label": "0"}, {"value": "100", "label": "100"}, {"value": "1000", "label": "1000"}]},
    {key:"q",label:"Quantum call units",initial:"20",options:[{"value": "1", "label": "1"}, {"value": "4", "label": "4"}, {"value": "20", "label": "20"}, {"value": "100", "label": "100"}, {"value": "500000", "label": "500,000"}]}],
  run:v=>{
const n=+v.n,N=2**n,Q=2**(n/2),setup=+v.setup,q=+v.q,read=1,c=N+read,total=setup+q*Q+read;
return [row('Classical cost',c),row('Quantum cost',total),row('Quantum call proxy',Q),row('Lower cost',c<total?'Classical':c>total?'Quantum':'Equal')];
  },
};
const choices=["Quantum", "Classical", "Equal"] as const;
const starting=runMathLab(mathLab,defaults(mathLab));
export const guess=makeGuess({
  question:"Which modeled cost is lower at the default setup?",choices,answer:choices.findIndex(choice => choice === starting[3].value),
  why:"Quantum costs 100+320+1, versus 256+1.",
});
