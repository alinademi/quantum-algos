import { makeGuess } from '../guess.ts';
import { defaults, runMathLab, type MathLab } from './math-lab.ts';

const row=(label:string,value:string|number)=>({label,value:String(value)});
export const mathLab:MathLab={
  controls:[{key:"L",label:"Layers",initial:"10",options:[{"value": "1", "label": "1"}, {"value": "10", "label": "10"}, {"value": "20", "label": "20"}, {"value": "50", "label": "50"}]},
    {key:"p",label:"Global replacement probability",initial:"0.1",options:[{"value": "0", "label": "0"}, {"value": "0.01", "label": "0.01"}, {"value": "0.1", "label": "0.1"}, {"value": "0.25", "label": "0.25"}]}],
  run:v=>{
const L=+v.L,p=+v.p,f=(1-p)**L;return [row('Remaining ideal weight',f.toFixed(9)),row('Marked outcome probability',(.25+.75*f).toFixed(9)),row('Other outcome probability',(.25-.25*f).toFixed(9)),row('TV from uniform',(.75*f).toFixed(9))];
  },
};
const choices=["Yes", "No"] as const;
const starting=runMathLab(mathLab,defaults(mathLab));
export const guess=makeGuess({
  question:"At default settings, does more than half the ideal weight remain?",choices,answer:+starting[0].value>.5?0:1,
  why:"Ten factors of 0.9 leave about 0.349.",
});
