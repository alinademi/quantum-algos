import { makeGuess } from '../guess.ts';
import { defaults, runMathLab, type MathLab } from './math-lab.ts';

const row=(label:string,value:string|number)=>({label,value:String(value)});
const fmt=(x:number)=>String(Number(x.toFixed(9)));
export const mathLab:MathLab={
  controls:[{key:"r",label:"T-state fraction",initial:"1",options:[{"value": "0", "label": "0"}, {"value": "0.25", "label": "0.25"}, {"value": "0.5", "label": "0.5"}, {"value": "0.7", "label": "0.7"}, {"value": "0.75", "label": "0.75"}, {"value": "1", "label": "1"}]}],
  run:v=>{
const r=+v.r,x=r/Math.SQRT2,y=x,z=0,sum=Math.abs(x)+Math.abs(y)+Math.abs(z);
    return [row('State','r |T⟩⟨T| + (1−r) I/2'),row('Bloch vector',[x,y,z].map(fmt).join(', ')),row('Octahedron sum',fmt(sum)),row('Free stabilizer mixture?',sum<=1?'Yes':'No'),row('Outside free hull?',sum>1?'Yes':'No'),row('Boundary T fraction',fmt(1/Math.SQRT2)),row('Precision','Rounded to nine decimal places.')];
  },
};
const choices=["No", "Yes"] as const;
const starting=runMathLab(mathLab,defaults(mathLab));
export const guess=makeGuess({
  question:"At r=1, is the T state a free stabilizer mixture?",choices,answer:choices.indexOf(starting.find(r=>r.label==='Free stabilizer mixture?')!.value as typeof choices[number]),
  why:"The pure T state has x=y=1/√2, and the sum of their magnitudes is √2, larger than one.",
});
