import { makeGuess } from '../guess.ts';
import { defaults, runMathLab, type MathLab } from './math-lab.ts';
import { entropy, binaryEntropy } from './entanglement-entropy.ts';
const row=(label:string,value:string|number)=>({label,value:String(value)});
const fmt=(x:number)=>String(Number(x.toFixed(9)));
export const mathLab:MathLab={
  controls:[{key:"angle",label:"Angle θ (degrees)",initial:"45",options:[{"value": "0", "label": "0"}, {"value": "30", "label": "30"}, {"value": "45", "label": "45"}, {"value": "60", "label": "60"}, {"value": "90", "label": "90"}]}],
  run:v=>{
const t=+v.angle*Math.PI/180,chi=binaryEntropy((1+Math.abs(Math.cos(t)))/2),p=(1+Math.abs(Math.sin(t)))/2,i=1-binaryEntropy(1-p);
    return [row('Input ensemble','Equally likely |0⟩ and cos θ |0⟩+sin θ |1⟩'),row('Holevo χ',fmt(chi)),row('Helstrom correct guess probability',fmt(p)),row('Helstrom mutual information',fmt(i)),row('Unassisted single-qubit upper bound',1),row('Precision','Entropy in bits, rounded to nine decimal places.')];
  },
};
const choices=["No", "Yes"] as const;
const starting=runMathLab(mathLab,defaults(mathLab));
export const guess=makeGuess({
  question:"Can the 45° pair yield a full bit of classical information?",choices,answer:+starting.find(r=>r.label==='Holevo χ')!.value<1?0:1,
  why:"At 45° the Holevo quantity is about 0.601 bits. Only orthogonal states in this pair reach one bit.",
});
