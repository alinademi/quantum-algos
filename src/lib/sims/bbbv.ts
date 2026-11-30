import { makeGuess } from '../guess.ts';
import { defaults, runMathLab, type MathLab } from './math-lab.ts';

const row=(label:string,value:string|number)=>({label,value:String(value)});
export const mathLab:MathLab={
  controls:[{key:"N",label:"Items",initial:"16",options:[{"value": "4", "label": "4"}, {"value": "16", "label": "16"}, {"value": "64", "label": "64"}, {"value": "256", "label": "256"}]},
    {key:"t",label:"Queries",initial:"1",options:[{"value": "0", "label": "0"}, {"value": "1", "label": "1"}, {"value": "2", "label": "2"}, {"value": "4", "label": "4"}, {"value": "8", "label": "8"}]}],
  run:v=>{
const N=+v.N,T=+v.t,theta=Math.asin(1/Math.sqrt(N)),dist=2*Math.abs(Math.sin(T*theta));
    return [row('Euclidean state distance per mark',dist.toFixed(9)),row('Sum of squared distances',(N*dist**2).toFixed(9)),row('Hybrid bound on sum of squares',4*T*T),row('One-query distance',(2/Math.sqrt(N)).toFixed(9)),row('Precision','Nine decimals; absolute tolerance 10⁻⁸')];
  },
};
const choices=["0.500000000", "1.000000000", "2.000000000"] as const;
const starting=runMathLab(mathLab,defaults(mathLab));
export const guess=makeGuess({
  question:"For 16 equally weighted items and one query, what is the state-vector change length for one marked item?",choices,answer:choices.findIndex(x=>x===starting.find(r=>r.label==='One-query distance')?.value),
  why:"The marked amplitude changes from 1/4 to −1/4. Its change has magnitude 1/2.",
});
