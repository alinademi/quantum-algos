import { makeGuess } from '../guess.ts';
import { defaults, runMathLab, type MathLab } from './math-lab.ts';
import { entropy, binaryEntropy } from './entanglement-entropy.ts';
const row=(label:string,value:string|number)=>({label,value:String(value)});
const fmt=(x:number)=>String(Number(x.toFixed(9)));
export const mathLab:MathLab={
  controls:[{key:"p",label:"Probability of 0",initial:"0.75",options:[{"value": "0.5", "label": "0.5"}, {"value": "0.6", "label": "0.6"}, {"value": "0.75", "label": "0.75"}, {"value": "0.9", "label": "0.9"}, {"value": "1", "label": "1"}]}],
  run:v=>{
const p=+v.p,g=Math.max(p,1-p),min=-Math.log2(g),max=2*Math.log2(Math.sqrt(p)+Math.sqrt(1-p));
    return [row('State','Classical distribution (p,1−p), no side information'),row('Best guessing probability',fmt(g)),row('Min-entropy',fmt(min)),row('Shannon entropy',fmt(binaryEntropy(p))),row('Max-entropy',fmt(max)),row('Precision','Entropy in bits, rounded to nine decimal places.')];
  },
};
const choices=["Yes", "No"] as const;
const starting=runMathLab(mathLab,defaults(mathLab));
export const guess=makeGuess({
  question:"For p=3/4, is min-entropy smaller than one bit?",choices,answer:+starting.find(r=>r.label==='Min-entropy')!.value<1?0:1,
  why:"Guessing 0 succeeds with probability 3/4, so min-entropy is only about 0.415 bits.",
});
