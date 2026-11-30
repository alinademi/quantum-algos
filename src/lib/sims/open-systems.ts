import { makeGuess } from '../guess.ts';
import { defaults, runMathLab, type MathLab } from './math-lab.ts';

const row=(label:string,value:string|number)=>({label,value:String(value)});
const fmt=(x:number)=>String(Number(x.toFixed(9)));
export const mathLab:MathLab={
  controls:[{key:"t",label:"Elapsed time",initial:"2",options:[{"value": "0", "label": "0"}, {"value": "1", "label": "1"}, {"value": "2", "label": "2"}, {"value": "4", "label": "4"}, {"value": "8", "label": "8"}]},
    {key:"gamma",label:"Pure-dephasing rate γφ",initial:"0",options:[{"value": "0", "label": "0"}, {"value": "0.25", "label": "0.25"}, {"value": "0.5", "label": "0.5"}, {"value": "1", "label": "1"}]}],
  run:v=>{
const t=+v.t,g=+v.gamma,g1=.5,g2=g1/2+g,p=.5*Math.exp(-g1*t),coh=.5*Math.exp(-g2*t),purity=p*p+(1-p)**2+2*coh*coh;
    return [row('Initial state','|+⟩'),row('T1',2),row('T2',fmt(1/g2)),row('Excited probability',fmt(p)),row('Off-diagonal magnitude',fmt(coh)),row('Density matrix trace',fmt((1-p)+p)),row('Purity',fmt(purity)),row('Precision','Rounded to nine decimal places; rates and times in reciprocal units.')];
  },
};
const choices=["4 time units", "2 time units", "1 time unit"] as const;
const starting=runMathLab(mathLab,defaults(mathLab));
export const guess=makeGuess({
  question:"With pure dephasing off, what is T2?",choices,answer:choices.findIndex(x=>parseInt(x)===+starting.find(r=>r.label==='T2')!.value),
  why:"Pure relaxation makes coherence decay at half the population decay rate, so T2=2T1.",
});
