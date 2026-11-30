import { makeGuess } from '../guess.ts';
import { defaults, runMathLab, type MathLab } from './math-lab.ts';
import { entropy, binaryEntropy } from './entanglement-entropy.ts';
const row=(label:string,value:string|number)=>({label,value:String(value)});
const fmt=(x:number)=>String(Number(x.toFixed(9)));
export const mathLab:MathLab={
  controls:[{key:"p",label:"Schmidt weight p",initial:"0.5",options:[{"value": "0", "label": "0"}, {"value": "0.25", "label": "0.25"}, {"value": "0.5", "label": "0.5"}, {"value": "0.75", "label": "0.75"}, {"value": "1", "label": "1"}]}],
  run:v=>{
const p=+v.p,h=binaryEntropy(p);
    return [row('State','√p |00⟩ + √(1−p) |11⟩'),row('H(X)',1),row('H(Z)',fmt(h)),row('Sum without memory',fmt(1+h)),row('Bound without memory',1),row('S(X|B)',fmt(1-h)),row('S(Z|B)',0),row('Sum with memory',fmt(1-h)),row('Bound with memory',fmt(1-h)),row('Precision','Rounded to nine decimal places.')];
  },
};
const choices=["0 bits", "1 bit", "2 bits"] as const;
const starting=runMathLab(mathLab,defaults(mathLab));
export const guess=makeGuess({
  question:"For the Bell pair, what is the sum of the two uncertainties given B?",choices,answer:choices.findIndex(x=>parseInt(x)===Number(starting.find(r=>r.label==='Sum with memory')!.value)),
  why:"At p=1/2, the memory predicts either selected basis, so the two conditional entropies add to zero.",
});
