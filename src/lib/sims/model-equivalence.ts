import { makeGuess } from '../guess.ts';
import { defaults, runMathLab, type MathLab } from './math-lab.ts';

const row=(label:string,value:string|number)=>({label,value:String(value)});
export const mathLab:MathLab={
  controls:[{key:"a",label:"Input cos θ|0⟩ + sin θ|1⟩ (θ in degrees)",initial:"45",options:[{"value": "0", "label": "0"}, {"value": "30", "label": "30"}, {"value": "45", "label": "45"}, {"value": "90", "label": "90"}]},
    {key:"m",label:"X measurement outcome",initial:"1",options:[{"value": "0", "label": "0"}, {"value": "1", "label": "1"}]}],
  run:v=>{
const t=+v.a*Math.PI/180,a=Math.cos(t),b=Math.sin(t),m=+v.m;
const z=(a+(-1)**m*b)/Math.SQRT2,o=(a-(-1)**m*b)/Math.SQRT2;
return [row('Branch probability','0.500000000'),row('Raw zero probability',(z*z).toFixed(9)),row('Corrected zero probability',((m?o:z)**2).toFixed(9)),row('Correction',m?'X':'I')];
  },
};
const choices=["0", "0.5", "1"] as const;
const starting=runMathLab(mathLab,defaults(mathLab));
export const guess=makeGuess({
  question:"For the default |+⟩ input and outcome 1, corrected zero probability is?",choices,answer:choices.findIndex(choice => choice === String(+starting[2].value)),
  why:"The X correction gives H|+⟩=|0⟩.",
});
