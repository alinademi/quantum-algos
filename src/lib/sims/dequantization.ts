import { makeGuess } from '../guess.ts';
import { defaults, runMathLab, type MathLab } from './math-lab.ts';

const row=(label:string,value:string|number)=>({label,value:String(value)});
export const mathLab:MathLab={
  controls:[{key:"u",label:"Row weights",initial:"123",options:[{"value": "123", "label": "123"}, {"value": "111", "label": "111"}, {"value": "301", "label": "301"}]},
    {key:"v",label:"Column weights",initial:"12",options:[{"value": "12", "label": "12"}, {"value": "11", "label": "11"}, {"value": "20", "label": "20"}]}],
  run:v=>{
const u=[...v.u].map(Number),w=[...v.v].map(Number),us=u.reduce((s,x)=>s+x*x,0),vs=w.reduce((s,x)=>s+x*x,0);
return [...u.map((x,i)=>row('Row '+i+' probability',(x*x/us).toFixed(9))),row('Entry (2,1) probability',(u[2]**2*w[1]**2/(us*vs)).toFixed(9)),row('Most likely row',u.indexOf(Math.max(...u)))];
  },
};
const choices=["0", "1", "2"] as const;
const starting=runMathLab(mathLab,defaults(mathLab));
export const guess=makeGuess({
  question:"Which row is most likely at the default weights (rows numbered 0,1,2)?",choices,answer:choices.indexOf(starting[4].value),
  why:"Row 2 has squared weight 9, largest of 1,4,9.",
});
