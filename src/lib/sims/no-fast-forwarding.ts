import { makeGuess } from '../guess.ts';
import { defaults, runMathLab, type MathLab } from './math-lab.ts';

const row=(label:string,value:string|number)=>({label,value:String(value)});
export const mathLab:MathLab={
  controls:[{key:"k",label:"Time in units of π/2",initial:"5",options:[{"value": "0", "label": "0"}, {"value": "1", "label": "1"}, {"value": "2", "label": "2"}, {"value": "5", "label": "5"}, {"value": "100", "label": "100"}, {"value": "101", "label": "101"}]}],
  run:v=>{
const k=+v.k,r=k%4,a=r*Math.PI/2,p=Math.cos(a)**2;return [row('Reduced time in units of π/2',r),row('X plus probability',p.toFixed(9)),row('Ideal rotation angle in units of π',2*a/Math.PI),row('Ideal rotation count',1)];
  },
};
const choices=["0", "0.5", "1"] as const;
const starting=runMathLab(mathLab,defaults(mathLab));
export const guess=makeGuess({
  question:"For the starting evolution time, what is P(X=+1)?",choices,answer:choices.findIndex(choice => choice === String(+starting[1].value)),
  why:"5π/2 differs from π/2 by a full period.",
});
