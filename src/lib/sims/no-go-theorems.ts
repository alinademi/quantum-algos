import { makeGuess } from '../guess.ts';
import { defaults, runMathLab, type MathLab } from './math-lab.ts';
import {c, cnot, abs2} from '../quantum.ts';
const row=(label:string,value:string|number)=>({label,value:String(value)});
const fmt=(x:number)=>String(Number(x.toFixed(9)));
export const mathLab:MathLab={
  controls:[{key:"state",label:"Input state on A",initial:"plus",options:[{"value": "zero", "label": "|0⟩"}, {"value": "one", "label": "|1⟩"}, {"value": "plus", "label": "|+⟩"}, {"value": "minus", "label": "|−⟩"}]}],
  run:v=>{
const a=v.state==='zero'?1:v.state==='one'?0:Math.SQRT1_2,b=v.state==='zero'?0:v.state==='one'?1:v.state==='plus'?Math.SQRT1_2:-Math.SQRT1_2;
    const out=cnot([c(a),c(0),c(b),c(0)],0,1),pa=abs2(out[0])+abs2(out[1]),pb=abs2(out[0])+abs2(out[2]);
    const f=(p:number)=>a*a*p+b*b*(1-p);
    return [row('Start',v.state+' on A; |0⟩ on B'),row('Output basis probabilities',out.map(x=>fmt(abs2(x))).join(', ')),row('A fidelity to input',fmt(f(pa))),row('B fidelity to input',fmt(f(pb))),row('Perfect copies?',Math.abs(f(pa)-1)<1e-12&&Math.abs(f(pb)-1)<1e-12?'Yes':'No'),row('Precision','Rounded to nine decimals; fidelity comparison tolerance 10⁻¹².')];
  },
};
const choices=["No", "Yes"] as const;
const starting=runMathLab(mathLab,defaults(mathLab));
export const guess=makeGuess({
  question:"Does CNOT copy |+⟩ into two perfect |+⟩ states?",choices,answer:choices.indexOf(starting.find(r=>r.label==='Perfect copies?')!.value as typeof choices[number]),
  why:"The output is an entangled Bell pair; each marginal is I/2, so both fidelities are 1/2.",
});
