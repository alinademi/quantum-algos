import { makeGuess } from '../guess.ts';
import { defaults, runMathLab, type MathLab } from './math-lab.ts';
import { entropy, binaryEntropy } from './entanglement-entropy.ts';
const row=(label:string,value:string|number)=>({label,value:String(value)});
const fmt=(x:number)=>String(Number(x.toFixed(9)));
export const mathLab:MathLab={
  controls:[{key:"p",label:"Bell fraction",initial:"1",options:[{"value": "0", "label": "0"}, {"value": "0.25", "label": "0.25"}, {"value": "0.5", "label": "0.5"}, {"value": "0.75", "label": "0.75"}, {"value": "1", "label": "1"}]}],
  run:v=>{
const p=+v.p,ls=[(1+3*p)/4,...Array(3).fill((1-p)/4)],s=entropy(ls),rev=p===1?'∞':fmt(-2-ls.reduce((a,b)=>a+Math.log2(b)/4,0));
    return [row('State','p |Φ+⟩⟨Φ+| + (1−p) I/4'),row('S(AB)',fmt(s)),row('S(A)',1),row('S(B)',1),row('S(A|B)',fmt(s-1)),row('I(A:B)',fmt(2-s)),row('D(ρ ‖ I/4)',fmt(2-s)),row('D(I/4 ‖ ρ)',rev),row('Precision','All entropies in bits, rounded to nine decimal places.')];
  },
};
const choices=["−1 bit", "0 bits", "1 bit"] as const;
const starting=runMathLab(mathLab,defaults(mathLab));
export const guess=makeGuess({
  question:"What is S(A|B) for the pure Bell pair?",choices,answer:choices.findIndex(x=>parseInt(x.replace('−','-'))===Number(starting.find(r=>r.label==='S(A|B)')!.value)),
  why:"The pure Bell pair has zero joint entropy, but each half has one bit of entropy.",
});
