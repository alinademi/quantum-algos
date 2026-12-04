import { makeGuess } from '../guess.ts';
import { defaults, runMathLab, type MathLab } from './math-lab.ts';

const row=(label:string,value:string|number)=>({label,value:String(value)});
export const mathLab:MathLab={
  controls:[{key:"theta",label:"RY angle in degrees",initial:"120",options:[{"value": "0", "label": "0"}, {"value": "60", "label": "60"}, {"value": "90", "label": "90"}, {"value": "120", "label": "120"}, {"value": "180", "label": "180"}]}],
  run:v=>{
const t=+v.theta*Math.PI/180,p=Math.sin(t/2)**2;
return [row('Acceptance probability',p.toFixed(9)),row('Promise',''+(p>=2/3?'Yes':p<=1/3?'No':'Outside promise'))];
  },
};
const choices=["Yes", "No", "Outside promise"] as const;
const starting=runMathLab(mathLab,defaults(mathLab));
export const guess=makeGuess({
  question:"What is the default circuit promise side?",choices,answer:choices.findIndex(choice => choice === starting[1].value),
  why:"At 120°, acceptance is 3/4.",
});
