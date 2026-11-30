import { makeGuess } from '../guess.ts';
import { defaults, runMathLab, type MathLab } from './math-lab.ts';

const row=(label:string,value:string|number)=>({label,value:String(value)});
const fmt=(x:number)=>String(Number(x.toFixed(9)));
export const mathLab:MathLab={
  controls:[{key:"f",label:"Depolarizing retention",initial:"0.98",options:[{"value": "0.9", "label": "0.9"}, {"value": "0.95", "label": "0.95"}, {"value": "0.98", "label": "0.98"}, {"value": "1", "label": "1"}]},
    {key:"v",label:"SPAM visibility",initial:"0.8",options:[{"value": "0.5", "label": "0.5"}, {"value": "0.8", "label": "0.8"}, {"value": "1", "label": "1"}]},
    {key:"m",label:"Random gates",initial:"5",options:[{"value": "1", "label": "1"}, {"value": "5", "label": "5"}, {"value": "10", "label": "10"}, {"value": "20", "label": "20"}]}],
  run:v=>{
const f=+v.f,vis=+v.v,m=+v.m,p0=.5+vis/2*f**m,p1=.5+vis/2*f**(m+1),fit=(p1-.5)/(p0-.5);
    return [row('Start','Nominal |0⟩; preparation/readout visibility v'),row('Survival at m',fmt(p0)),row('Survival at m+1',fmt(p1)),row('Recovered decay parameter f',fmt(fit)),row('Average Clifford gate infidelity',fmt((1-fit)/2)),row('Precision','Rounded to nine decimal places; ratio uses unrounded probabilities.')];
  },
};
const choices=["1%", "2%", "0.2%"] as const;
const starting=runMathLab(mathLab,defaults(mathLab));
export const guess=makeGuess({
  question:"For f=0.98, what is the ideal qubit average infidelity?",choices,answer:choices.findIndex(x=>parseFloat(x)/100===+starting.find(r=>r.label==='Average Clifford gate infidelity')!.value),
  why:"The dimension-two relation halves 1−f, so a decay of 0.98 means average infidelity 0.01.",
});
