import { makeGuess } from '../guess.ts';
import { defaults, runMathLab, type MathLab } from './math-lab.ts';

const row=(label:string,value:string|number)=>({label,value:String(value)});
export const mathLab:MathLab={
  controls:[{key:"m",label:"Independent pairs",initial:"16",options:[{"value": "4", "label": "4"}, {"value": "16", "label": "16"}, {"value": "64", "label": "64"}, {"value": "256", "label": "256"}]},
    {key:"mean",label:"Fictional mean savings",initial:"5",options:[{"value": "0", "label": "0"}, {"value": "2", "label": "2"}, {"value": "5", "label": "5"}]}],
  run:v=>{
const m=+v.m,a=+v.mean,h=20*Math.sqrt(Math.log(40)/(2*m));return [row('Confidence radius',h.toFixed(9)),row('Lower confidence bound',Math.max(-10,a-h).toFixed(9)),row('Upper confidence bound',Math.min(10,a+h).toFixed(9)),row('Evidence of positive mean',a-h>0?'Yes':'Not established')];
  },
};
const choices=["Yes", "Not established"] as const;
const starting=runMathLab(mathLab,defaults(mathLab));
export const guess=makeGuess({
  question:"At default mean and count, does the interval establish positive mean savings?",choices,answer:choices.findIndex(choice => choice === starting[3].value),
  why:"The radius is about 6.79 units, so the interval includes zero.",
});
