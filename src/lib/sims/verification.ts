import { makeGuess } from '../guess.ts';
import { defaults, runMathLab, type MathLab } from './math-lab.ts';

const row=(label:string,value:string|number)=>({label,value:String(value)});
export const mathLab:MathLab={
  controls:[{key:"t",label:"Hidden traps",initial:"3",options:[{"value": "1", "label": "1"}, {"value": "2", "label": "2"}, {"value": "3", "label": "3"}, {"value": "4", "label": "4"}]},
    {key:"k",label:"Corrupted slots",initial:"2",options:[{"value": "1", "label": "1"}, {"value": "2", "label": "2"}, {"value": "3", "label": "3"}, {"value": "4", "label": "4"}]}],
  run:v=>{
const N=8,t=+v.t,k=+v.k;let miss=1;for(let i=0;i<t;i++)miss*=Math.max(0,N-k-i)/(N-i);
return [row('Detection probability',(1-miss).toFixed(9)),row('Miss probability',miss.toFixed(9)),row('Slots',N)];
  },
};
const choices=["More likely", "Less likely", "Equal"] as const;
const starting=runMathLab(mathLab,defaults(mathLab));
export const guess=makeGuess({
  question:"For the default settings, is detection more or less likely than missing?",choices,answer:+starting[0].value>+starting[1].value?0:+starting[0].value<+starting[1].value?1:2,
  why:"Three traps among eight catch two fixed corruptions with probability 9/14.",
});
