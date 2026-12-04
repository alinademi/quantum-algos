import { makeGuess } from '../guess.ts';
import { defaults, runMathLab, type MathLab } from './math-lab.ts';

const row=(label:string,value:string|number)=>({label,value:String(value)});
export const mathLab:MathLab={
  controls:[{key:"q",label:"Sampler",initial:"spoof",options:[{"value": "ideal", "label": "ideal"}, {"value": "spoof", "label": "spoof"}, {"value": "uniform", "label": "uniform"}]}],
  run:v=>{
const p=[.4,.3,.2,.1],q=v.q==='ideal'?p:v.q==='spoof'?[.5,.1,.3,.1]:[.25,.25,.25,.25],xeb=p.reduce((a,x,i)=>a+x*(p.length*q[i]-1),0),tv=p.reduce((a,x,i)=>a+Math.abs(x-q[i]),0)/2;
return [row('Linear XEB',xeb.toFixed(9)),row('Total variation distance',tv.toFixed(9))];
  },
};
const choices=["0", "0.2", "0.5"] as const;
const starting=runMathLab(mathLab,defaults(mathLab));
export const guess=makeGuess({
  question:"What is the default score-matching sampler’s total variation distance?",choices,answer:choices.findIndex(choice => choice === String(+starting[1].value)),
  why:"It matches the ideal XEB score but moves 0.2 probability mass.",
});
