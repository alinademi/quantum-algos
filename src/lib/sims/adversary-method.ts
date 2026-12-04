import { makeGuess } from '../guess.ts';
import { defaults, runMathLab, type MathLab } from './math-lab.ts';

const row=(label:string,value:string|number)=>({label,value:String(value)});
export const mathLab:MathLab={
  controls:[{key:"n",label:"Marked possibilities",initial:"4",options:[{"value": "2", "label": "2"}, {"value": "4", "label": "4"}, {"value": "9", "label": "9"}, {"value": "16", "label": "16"}]},
    {key:"w",label:"Weights",initial:"uniform",options:[{"value": "uniform", "label": "uniform"}, {"value": "increasing", "label": "increasing"}]}],
  run:v=>{
const n=+v.n,w=Array.from({length:n},(_,i)=>v.w==='uniform'?1:i+1),s=Math.hypot(...w),m=Math.max(...w);
return [row('Star norm',s.toFixed(9)),row('Largest masked norm',m),row('Ratio',(s/m).toFixed(9)),row('Uniform optimum',Math.sqrt(n).toFixed(9))];
  },
};
const choices=["1", "2", "4"] as const;
const starting=runMathLab(mathLab,defaults(mathLab));
export const guess=makeGuess({
  question:"Four equal edges give which ratio?",choices,answer:choices.findIndex(choice => choice === String(+starting[2].value)),
  why:"Set four marked possibilities and uniform weights: the star norm is 2 and each masked norm is 1.",
});
