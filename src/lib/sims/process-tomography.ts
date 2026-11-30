import { makeGuess } from '../guess.ts';
import { defaults, runMathLab, type MathLab } from './math-lab.ts';

const row=(label:string,value:string|number)=>({label,value:String(value)});
const fmt=(x:number)=>String(Number(x.toFixed(9)));
export const mathLab:MathLab={
  controls:[{key:"p",label:"Bit-flip probability",initial:"0.25",options:[{"value": "0", "label": "0"}, {"value": "0.25", "label": "0.25"}, {"value": "0.5", "label": "0.5"}, {"value": "0.75", "label": "0.75"}, {"value": "1", "label": "1"}]},
    {key:"vis",label:"Readout visibility",initial:"1",options:[{"value": "0.8", "label": "0.8"}, {"value": "1", "label": "1"}]}],
  run:v=>{
const p=+v.p,vis=+v.vis,probes=[[0,0,1],[0,0,-1],[1,0,0],[0,1,0]];
    const data=probes.map(([x,y,z])=>[vis*x,vis*(1-2*p)*y,vis*(1-2*p)*z]);
    const t=data[0].map((x,i)=>(x+data[1][i])/2),z=data[0].map((x,i)=>(x-data[1][i])/2),x=data[2].map((x,i)=>x-t[i]),y=data[3].map((x,i)=>x-t[i]),f=(a:number[])=>a.map(fmt).join(', ');
    return [row('Input probes','|0⟩, |1⟩, |+⟩, |+i⟩'),...data.map((r,i)=>row('Ideal-model probe '+(i+1)+' output (X,Y,Z)',f(r))),row('Translation',f(t)),row('Column X',f(x)),row('Column Y',f(y)),row('Column Z',f(z)),row('Precision','Rounded to nine decimal places.')];
  },
};
const choices=["Unchanged", "Halved", "Reversed"] as const;
const starting=runMathLab(mathLab,defaults(mathLab));
export const guess=makeGuess({
  question:"For p=1/4 and ideal readout, what happens to the X component?",choices,answer:choices.findIndex(x=>x===(+starting.find(r=>r.label==='Column X')!.value.split(',')[0]===1?'Unchanged':+starting.find(r=>r.label==='Column X')!.value.split(',')[0]===.5?'Halved':'Reversed')),
  why:"An X error commutes with X, while it reverses Y and Z. The X probe is unchanged.",
});
