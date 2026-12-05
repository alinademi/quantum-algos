import { makeGuess } from '../guess.ts';
import { defaults, runMathLab, type MathLab } from './math-lab.ts';

const row=(label:string,value:string|number)=>({label,value:String(value)});
export const mathLab:MathLab={
  controls:[{key:"n",label:"Mixed-register qubits",initial:"2",options:[{"value": "1", "label": "1"}, {"value": "2", "label": "2"}, {"value": "3", "label": "3"}, {"value": "4", "label": "4"}]},
    {key:"phase",label:"Last phase in degrees",initial:"180",options:[{"value": "0", "label": "0"}, {"value": "90", "label": "90"}, {"value": "180", "label": "180"}, {"value": "270", "label": "270"}]}],
  run:v=>{
const d=2**+v.n,t=+v.phase*Math.PI/180,re=(d-1+Math.cos(t))/d,im=Math.sin(t)/d;
return [row('Real normalized trace',re.toFixed(9)),row('Imaginary normalized trace',im.toFixed(9)),row('X plus probability',((1+re)/2).toFixed(9)),row('Y plus probability',((1+im)/2).toFixed(9))];
  },
};
const choices=["0.25", "0.5", "0.75"] as const;
const starting=runMathLab(mathLab,defaults(mathLab));
export const guess=makeGuess({
  question:"At the starting setting, X=+1 probability is?",choices,answer:choices.findIndex(choice => choice === String(+starting[2].value)),
  why:"Three +1 phases and one −1 give trace 2; dividing by four gives the normalized trace 1/2.",
});
