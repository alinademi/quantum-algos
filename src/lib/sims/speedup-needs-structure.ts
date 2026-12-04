import { makeGuess } from '../guess.ts';
import { defaults, runMathLab, type MathLab } from './math-lab.ts';

const row=(label:string,value:string|number)=>({label,value:String(value)});
export const mathLab:MathLab={
  controls:[{key:"N",label:"Values",initial:"8",options:[{"value": "4", "label": "4"}, {"value": "8", "label": "8"}, {"value": "16", "label": "16"}]},
    {key:"k",label:"Classical calls",initial:"2",options:[{"value": "1", "label": "1"}, {"value": "2", "label": "2"}, {"value": "3", "label": "3"}, {"value": "4", "label": "4"}]}],
  run:v=>{
const N=+v.N,k=+v.k;let p=1;for(let i=1;i<k;i++)p*=Math.max(0,N/2-i)/(N-i);
return [row('Balanced miss probability',p.toFixed(9)),row('Exact classical calls',N/2+1),row('Exact quantum calls',1)];
  },
};
const choices=["1", "4", "5"] as const;
const starting=runMathLab(mathLab,defaults(mathLab));
export const guess=makeGuess({
  question:"Eight values need how many exact classical calls worst case?",choices,answer:choices.findIndex(choice => choice === starting[1].value),
  why:"With eight values, four equal answers fit both promises, so an exact classical algorithm needs five calls in the worst case.",
});
