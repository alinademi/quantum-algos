import { makeGuess } from '../guess.ts';
import { defaults, runMathLab, type MathLab } from './math-lab.ts';
import { entropy, binaryEntropy } from './entanglement-entropy.ts';
const row=(label:string,value:string|number)=>({label,value:String(value)});
const fmt=(x:number)=>String(Number(x.toFixed(9)));
export const mathLab:MathLab={
  controls:[{key:"p",label:"Source larger Schmidt weight",initial:"0.5",options:[{"value": "0.5", "label": "0.5"}, {"value": "0.6", "label": "0.6"}, {"value": "0.75", "label": "0.75"}, {"value": "1", "label": "1"}]},
    {key:"q",label:"Target larger Schmidt weight",initial:"0.75",options:[{"value": "0.5", "label": "0.5"}, {"value": "0.6", "label": "0.6"}, {"value": "0.75", "label": "0.75"}, {"value": "1", "label": "1"}]}],
  run:v=>{
const p=+v.p,q=+v.q,hp=binaryEntropy(p),hq=binaryEntropy(q);
    return [row('States','√p |00⟩+√(1−p)|11⟩ to √q |00⟩+√(1−q)|11⟩'),row('Source entropy of entanglement',fmt(hp)),row('Target entropy of entanglement',fmt(hq)),row('Deterministic conversion by LOCC?',p<=q?'Yes':'No'),row('Reverse deterministic conversion?',q<=p?'Yes':'No'),row('Precision','Entropies in ebits, rounded to nine decimal places.')];
  },
};
const choices=["Yes", "No"] as const;
const starting=runMathLab(mathLab,defaults(mathLab));
export const guess=makeGuess({
  question:"Can a Bell pair become a less entangled pair by deterministic LOCC?",choices,answer:choices.indexOf(starting.find(r=>r.label==='Deterministic conversion by LOCC?')!.value as typeof choices[number]),
  why:"The source weights (1/2,1/2) are majorized by (3/4,1/4), so deterministic conversion is possible.",
});
