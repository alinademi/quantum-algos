import { makeGuess } from '../guess.ts';
import { defaults, runMathLab, type MathLab } from './math-lab.ts';
import { entropy, binaryEntropy } from './entanglement-entropy.ts';
const row=(label:string,value:string|number)=>({label,value:String(value)});
const fmt=(x:number)=>String(Number(x.toFixed(9)));
export const mathLab:MathLab={
  controls:[{key:"p",label:"Probability of eigenvalue-1 symbol",initial:"0.25",options:[{"value": "0", "label": "0"}, {"value": "0.25", "label": "0.25"}, {"value": "0.5", "label": "0.5"}, {"value": "0.75", "label": "0.75"}, {"value": "1", "label": "1"}]},
    {key:"n",label:"Block length",initial:"8",options:[{"value": "4", "label": "4"}, {"value": "8", "label": "8"}, {"value": "12", "label": "12"}]}],
  run:v=>{
const p=+v.p,n=+v.n;let dim=0,mass=0,choose=1;const ks:number[]=[];
    for(let k=0;k<=n;k++){if(Math.abs(k/n-p)<=.15+1e-12){ks.push(k);dim+=choose;mass+=choose*p**k*(1-p)**(n-k);}choose=choose*(n-k)/(k+1);}
    const bits=Math.ceil(Math.log2(dim)-1e-12);
    return [row('Source','n independent qubits with eigenvalues (1−p,p)'),row('Retained counts of symbol 1',ks.join(', ')),row('Full space dimension',2**n),row('Typical subspace dimension',Math.round(dim)),row('Retained probability mass',fmt(mass)),row('Qubits for typical subspace',bits),row('Asymptotic entropy rate',fmt(binaryEntropy(p))),row('Precision','Rounded to nine decimals; inclusive frequency tolerance 10⁻¹².')];
  },
};
const choices=["Yes", "No"] as const;
const starting=runMathLab(mathLab,defaults(mathLab));
export const guess=makeGuess({
  question:"For n=8 and p=1/4, is the retained subspace smaller than the full space?",choices,answer:+starting.find(r=>r.label==='Typical subspace dimension')!.value<+starting.find(r=>r.label==='Full space dimension')!.value?0:1,
  why:"Only counts 1, 2 and 3 lie in the selected window; there are 92 such strings rather than 256.",
});
