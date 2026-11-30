import { makeGuess } from '../guess.ts';
import { defaults, runMathLab, type MathLab } from './math-lab.ts';
import { entropy, binaryEntropy } from './entanglement-entropy.ts';
const row=(label:string,value:string|number)=>({label,value:String(value)});
const fmt=(x:number)=>String(Number(x.toFixed(9)));
export const mathLab:MathLab={
  controls:[{key:"r",label:"Initial x component",initial:"1",options:[{"value": "0", "label": "0"}, {"value": "0.25", "label": "0.25"}, {"value": "0.5", "label": "0.5"}, {"value": "0.75", "label": "0.75"}, {"value": "1", "label": "1"}]},
    {key:"e",label:"Phase-flip chance",initial:"0.25",options:[{"value": "0", "label": "0"}, {"value": "0.125", "label": "0.125"}, {"value": "0.25", "label": "0.25"}, {"value": "0.5", "label": "0.5"}]}],
  run:v=>{
const r=+v.r,e=+v.e,t=(1-2*e)*r,cr=(x:number)=>1-binaryEntropy((1+x)/2);
    return [row('Start','ρ=(I+rX)/2 in the Z basis'),row('Before l1 coherence',fmt(r)),row('After l1 coherence',fmt(t)),row('Before relative entropy coherence',fmt(cr(r))),row('After relative entropy coherence',fmt(cr(t))),row('After off-diagonal magnitude',fmt(t/2)),row('Precision','Relative entropy in bits, rounded to nine decimal places.')];
  },
};
const choices=["1/2", "1", "0"] as const;
const starting=runMathLab(mathLab,defaults(mathLab));
export const guess=makeGuess({
  question:"At r=1 and flip chance 1/4, what is the remaining l1 coherence?",choices,answer:choices.findIndex(x=>x===(+starting.find(r=>r.label==='After l1 coherence')!.value===.5?'1/2':+starting.find(r=>r.label==='After l1 coherence')!.value===1?'1':'0')),
  why:"The phase-flip mixture cancels half of the off-diagonal amplitude, leaving each off-diagonal magnitude 1/4.",
});
