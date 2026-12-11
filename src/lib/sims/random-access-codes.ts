import { makeGuess } from '../guess.ts';
import { defaults, runMathLab, type MathLab } from './math-lab.ts';

const row=(label:string,value:string|number)=>({label,value:String(value)});
const fmt=(x:number)=>String(Number(x.toFixed(9)));
export const mathLab:MathLab={
  controls:[{key:"ab",label:"Two input bits",initial:"01",options:[{"value": "00", "label": "00"}, {"value": "01", "label": "01"}, {"value": "10", "label": "10"}, {"value": "11", "label": "11"}]},
    {key:"ask",label:"Requested bit",initial:"b",options:[{"value": "a", "label": "a"}, {"value": "b", "label": "b"}]}],
  run:v=>{
const a=+v.ab[0],b=+v.ab[1],x=(1-2*a)/Math.SQRT2,z=(1-2*b)/Math.SQRT2,bit=v.ask==='a'?a:b,m=v.ask==='a'?x:z,p0=(1+m)/2,p=bit===0?p0:1-p0;
    return [row('Encoded Bloch vector (x,y,z)',[x,0,z].map(fmt).join(', ')),row('Measurement basis',v.ask==='a'?'X':'Z'),row('Probability of guessed bit 0',fmt(p0)),row('Quantum correct probability',fmt(p)),row('Classical correct probability (stores a)',v.ask==='a'?1:.5),row('Optimal unassisted classical uniform average',.75),row('Precision','Rounded to nine decimal places.')];
  },
};
const choices=["Yes", "No"] as const;
const starting=runMathLab(mathLab,defaults(mathLab));
export const guess=makeGuess({
  question:"Without pre-shared entanglement, can the quantum code beat the best classical average success of 3/4?",choices,answer:+starting.find(r=>r.label==='Quantum correct probability')!.value>.75?0:1,
  why:"At any input and requested index the quantum probability is about 0.854. The optimal unassisted classical uniform average is 0.75.",
});
