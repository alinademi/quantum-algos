import { makeGuess } from '../guess.ts';
import { defaults, runMathLab, type MathLab } from './math-lab.ts';

const row=(label:string,value:string|number)=>({label,value:String(value)});
export const mathLab:MathLab={
  controls:[{key:"u",label:"Row weights",initial:"123",options:[{"value": "123", "label": "123"}, {"value": "111", "label": "111"}, {"value": "301", "label": "301"}]},
    {key:"v",label:"Column weights",initial:"12",options:[{"value": "12", "label": "12"}, {"value": "11", "label": "11"}, {"value": "20", "label": "20"}]}],
  run:v=>{
const u=[...v.u].map(Number),w=[...v.v].map(Number),us=u.reduce((s,x)=>s+x*x,0),vs=w.reduce((s,x)=>s+x*x,0);
return [...u.map((x,i)=>row('Row '+i+' probability',(x*x/us).toFixed(9))),row('Entry (2,1) probability',(u[2]**2*w[1]**2/(us*vs)).toFixed(9)),row('Most likely row',u.filter(x=>x===Math.max(...u)).length>1?'Tie':u.indexOf(Math.max(...u)))];
  },
};
const choices=["1/2", "9/14", "1/3"] as const;
const starting=runMathLab(mathLab,defaults(mathLab));
export const guess=makeGuess({
  question:"What is the probability of row 2 for the default row weights 1, 2, 3?",choices,answer:choices.indexOf(choices.find((x)=>{const [a,b]=x.split("/").map(Number);return Math.abs(a/b-Number(starting[2].value))<1e-9;})!),
  why:"Length-square sampling gives 9/(1+4+9)=9/14, not weight 3/(1+2+3)=1/2.",
});
