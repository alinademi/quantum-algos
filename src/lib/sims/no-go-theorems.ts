import { makeGuess } from '../guess.ts';
import { defaults, runMathLab, type MathLab } from './math-lab.ts';
import {c, cnot, abs2, add, mul, conj, matVec, type C} from '../quantum.ts';
const row=(label:string,value:string|number)=>({label,value:String(value)});
const fmt=(x:number)=>String(Number(x.toFixed(9)));
export const mathLab:MathLab={
  controls:[{key:"state",label:"Input state on A",initial:"plus",options:[{"value": "zero", "label": "|0⟩"}, {"value": "one", "label": "|1⟩"}, {"value": "plus", "label": "|+⟩"}, {"value": "minus", "label": "|−⟩"}]}],
  run:v=>{
const a=v.state==='zero'?1:v.state==='one'?0:Math.SQRT1_2,b=v.state==='zero'?0:v.state==='one'?1:v.state==='plus'?Math.SQRT1_2:-Math.SQRT1_2;
    const out=cnot([c(a),c(0),c(b),c(0)],0,1);
    // Reduced states of the 2-qubit output (index 2*A+B), then fidelity <psi|rho|psi> to the real input (a,b).
    const psi=[c(a),c(b)],rhoA=[0,1].map(i=>[0,1].map(j=>[0,1].reduce((t,k)=>add(t,mul(out[2*i+k],conj(out[2*j+k]))),c(0)))),rhoB=[0,1].map(i=>[0,1].map(j=>[0,1].reduce((t,k)=>add(t,mul(out[2*k+i],conj(out[2*k+j]))),c(0))));
    const fid=(r:C[][])=>matVec(r,psi).reduce((t,x,i)=>t+mul(conj(psi[i]),x).re,0);
    const fa=fid(rhoA),fb=fid(rhoB);
    return [row('Start',v.state+' on A; |0⟩ on B'),row('Output basis probabilities',out.map(x=>fmt(abs2(x))).join(', ')),row('A fidelity to input, ⟨ψ|ρ_A|ψ⟩',fmt(fa)),row('B fidelity to input, ⟨ψ|ρ_B|ψ⟩',fmt(fb)),row('Perfect copies?',Math.abs(fa-1)<1e-12&&Math.abs(fb-1)<1e-12?'Yes':'No'),row('Precision','Rounded to nine decimals; fidelity comparison tolerance 10⁻¹².')];
  },
};
const choices=["No", "Yes"] as const;
const starting=runMathLab(mathLab,defaults(mathLab));
export const guess=makeGuess({
  question:"Does CNOT copy |+⟩ into two perfect |+⟩ states?",choices,answer:choices.indexOf(starting.find(r=>r.label==='Perfect copies?')!.value as typeof choices[number]),
  why:"The output is an entangled Bell pair; each marginal is I/2, so both fidelities are 1/2.",
});
