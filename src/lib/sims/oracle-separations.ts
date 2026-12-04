import { makeGuess } from '../guess.ts';
import { defaults, runMathLab, type MathLab } from './math-lab.ts';

const row=(label:string,value:string|number)=>({label,value:String(value)});
export const mathLab:MathLab={
  controls:[{key:"n",label:"Address bits",initial:"8",options:[{"value": "4", "label": "4"}, {"value": "6", "label": "6"}, {"value": "8", "label": "8"}, {"value": "10", "label": "10"}]},
    {key:"m",label:"Calls",initial:"7",options:[{"value": "3", "label": "3"}, {"value": "5", "label": "5"}, {"value": "7", "label": "7"}, {"value": "8", "label": "8"}, {"value": "10", "label": "10"}]}],
  run:v=>{
const n=+v.n,m=+v.m,N=2**n,d=n-1;let rank=m<d?0:1,none=1;
if(m>=d)for(let j=0;j<d;j++)rank*=1-2**(j-m);
for(let j=0;j<m;j++)none*=Math.max(0,N-2*j)/(N-j);
return [row('Full rank probability',rank.toFixed(9)),row('Collision probability',(1-none).toFixed(9)),row('Equations needed',d)];
  },
};
const choices=["7", "8", "16"] as const;
const starting=runMathLab(mathLab,defaults(mathLab));
export const guess=makeGuess({
  question:"For eight address bits, how many independent equations are needed?",choices,answer:choices.findIndex(choice => choice === starting[2].value),
  why:"The orthogonal space has dimension seven.",
});
