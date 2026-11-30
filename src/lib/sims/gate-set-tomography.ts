import { makeGuess } from '../guess.ts';
import { defaults, runMathLab, type MathLab } from './math-lab.ts';

const row=(label:string,value:string|number)=>({label,value:String(value)});
const fmt=(x:number)=>String(Number(x.toFixed(9)));
export const mathLab:MathLab={
  controls:[{key:"n",label:"Number of gates",initial:"2",options:[{"value": "0", "label": "0"}, {"value": "1", "label": "1"}, {"value": "2", "label": "2"}, {"value": "5", "label": "5"}, {"value": "10", "label": "10"}]},
    {key:"k",label:"Gauge scale k",initial:"0.75",options:[{"value": "0.75", "label": "0.75"}, {"value": "1", "label": "1"}, {"value": "1.25", "label": "1.25"}]}],
  run:v=>{
const n=+v.n,k=+v.k,s=.8,m=.6,g=.9,sp=s*k,mp=m/k,p=(1+s*m*g**n)/2,pp=(1+sp*mp*g**n)/2;
    return [row('Initial representation','z preparation 0.8, readout 0.6, per-gate retention 0.9'),row('Gauge preparation',fmt(sp)),row('Gauge readout',fmt(mp)),row('Initial probability of 0',fmt(p)),row('Gauge probability of 0',fmt(pp)),row('Absolute probability difference',fmt(Math.abs(p-pp))),row('Precision','Rounded to nine decimals.')];
  },
};
const choices=["No", "Yes"] as const;
const starting=runMathLab(mathLab,defaults(mathLab));
export const guess=makeGuess({
  question:"Does changing the gauge scale change the predicted outcome odds?",choices,answer:+starting.find(r=>r.label==='Absolute probability difference')!.value===0?0:1,
  why:"The preparation is multiplied by k and readout divided by k, so the product and every sequence probability stay fixed.",
});
