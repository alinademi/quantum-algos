import { makeGuess } from '../guess.ts';
import { defaults, runMathLab, type MathLab } from './math-lab.ts';

const row=(label:string,value:string|number)=>({label,value:String(value)});
const fmt=(x:number)=>String(Number(x.toFixed(9)));
export const mathLab:MathLab={
  controls:[{key:"n",label:"Copies",initial:"3",options:[{"value": "1", "label": "1"}, {"value": "3", "label": "3"}, {"value": "5", "label": "5"}, {"value": "9", "label": "9"}]},
    {key:"rule",label:"Accept null when",initial:"majority",options:[{"value": "majority", "label": "Majority are 1"}, {"value": "all", "label": "All are 1"}, {"value": "any", "label": "At least one is 1"}]}],
  run:v=>{
const n=+v.n,k=v.rule==='majority'?(n+1)/2:v.rule==='all'?n:1;
    const tail=(p:number)=>{let s=0,c=1;for(let i=0;i<=n;i++){if(i>=k)s+=c*p**i*(1-p)**(n-i);c*= (n-i)/(i+1);}return s;};
    const alpha=1-tail(.75),beta=tail(.25);
    return [row('States','Null: Bernoulli(3/4), alternative: Bernoulli(1/4)'),row('Minimum ones to accept null',k),row('False rejection α',fmt(alpha)),row('False acceptance β',fmt(beta)),row('Average error (equal priors)',fmt((alpha+beta)/2)),row('Stein exponent (bits/copy)',fmt(.5*Math.log2(3))),row('Chernoff exponent (bits/copy)',fmt(-Math.log2(Math.sqrt(3)/2))),row('Precision','Rounded to nine decimal places.')];
  },
};
const choices=["Yes", "No"] as const;
const starting=runMathLab(mathLab,defaults(mathLab));
export const guess=makeGuess({
  question:"With three copies and majority, is the average error less than 1/4?",choices,answer:+starting.find(r=>r.label==='Average error (equal priors)')!.value<.25?0:1,
  why:"A majority of three has error 5/32, below one-copy error 1/4.",
});
