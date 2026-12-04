import { makeGuess } from '../guess.ts';
import { defaults, runMathLab, type MathLab } from './math-lab.ts';

const row=(label:string,value:string|number)=>({label,value:String(value)});
export const mathLab:MathLab={
  controls:[{key:"n",label:"Rarity exponent",initial:"8",options:[{"value": "2", "label": "2"}, {"value": "4", "label": "4"}, {"value": "8", "label": "8"}, {"value": "12", "label": "12"}]},
    {key:"r",label:"Conditional success",initial:"0.75",options:[{"value": "0.25", "label": "0.25"}, {"value": "0.5", "label": "0.5"}, {"value": "0.75", "label": "0.75"}]}],
  run:v=>{
const n=+v.n,r=+v.r,p=2**(-n),a=p*r;return [row('Flag probability',p.toFixed(12)),row('Joint acceptance',a.toFixed(12)),row('Conditional acceptance',(a/p).toFixed(9)),row('Mean runs for flag',1/p)];
  },
};
const choices=["8", "16", "256"] as const;
const starting=runMathLab(mathLab,defaults(mathLab));
export const guess=makeGuess({
  question:"At the default flag rarity, how many ordinary runs are needed on average for one flag?",choices,answer:choices.findIndex(choice => choice === starting[3].value),
  why:"A flag occurs with probability 1/256.",
});
