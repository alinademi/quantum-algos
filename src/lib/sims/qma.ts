import { makeGuess } from '../guess.ts';
import { defaults, runMathLab, type MathLab } from './math-lab.ts';

const row=(label:string,value:string|number)=>({label,value:String(value)});
export const mathLab:MathLab={
  controls:[{key:"instance",label:"Verifier instance",initial:"yes",options:[{"value": "yes", "label": "yes"}, {"value": "no", "label": "no"}]},
    {key:"w",label:"Witness",initial:"bell",options:[{"value": "bell", "label": "Φ+"}, {"value": "minus", "label": "Φ−"}, {"value": "zero", "label": "|00⟩"}, {"value": "one", "label": "|01⟩"}]}],
  run:v=>{
const s=1/Math.SQRT2,w=v.w==='bell'?[s,0,0,s]:v.w==='minus'?[s,0,0,-s]:v.w==='zero'?[1,0,0,0]:[0,1,0,0],p=v.instance==='yes'?((w[0]+w[3])*s)**2:0;
return [row('Acceptance probability',p.toFixed(9)),row('Maximum over witnesses',v.instance==='yes'?1:0),row('Passes completeness threshold',p>=2/3?'Yes':'No')];
  },
};
const choices=["Yes", "No"] as const;
const starting=runMathLab(mathLab,defaults(mathLab));
export const guess=makeGuess({
  question:"Does the default Bell witness pass the completeness threshold?",choices,answer:choices.findIndex(choice => choice === starting[2].value),
  why:"The inverse Bell circuit accepts this witness with probability 1.",
});
