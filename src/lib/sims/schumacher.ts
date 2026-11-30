import { makeGuess } from '../guess.ts';
import { defaults, runMathLab, type MathLab } from './math-lab.ts';
import { entropy, binaryEntropy } from './entanglement-entropy.ts';
const row=(label:string,value:string|number)=>({label,value:String(value)});
const fmt=(x:number)=>String(Number(x.toFixed(9)));
export const mathLab:MathLab={
  controls:[{key:"p",label:"Probability of symbol 1",initial:"0.25",options:[{"value": "0", "label": "0"}, {"value": "0.25", "label": "0.25"}, {"value": "0.5", "label": "0.5"}, {"value": "0.75", "label": "0.75"}, {"value": "1", "label": "1"}]},
    {key:"n",label:"Block length",initial:"8",options:[{"value": "4", "label": "4"}, {"value": "8", "label": "8"}, {"value": "12", "label": "12"}]}],
  run:v=>{
const p=+v.p,n=+v.n;let dim=0,mass=0,choose=1;const ks:number[]=[];
    for(let k=0;k<=n;k++){if(Math.abs(k/n-p)<=.15+1e-12){ks.push(k);dim+=choose;mass+=choose*p**k*(1-p)**(n-k);}choose=choose*(n-k)/(k+1);}
    const bits=Math.ceil(Math.log2(dim)-1e-12);
    return [row('Source','n independent qubits with eigenvalues (1−p,p)'),row('Retained counts of symbol 1',ks.join(', ')),row('Full space dimension',2**n),row('Typical subspace dimension',Math.round(dim)),row('Retained probability mass',fmt(mass)),row('Qubits for this frequency-window subspace',bits),row('Asymptotic entropy rate',fmt(binaryEntropy(p))),...(p===0||p===1?[row('Pure source','Needs 0 qubits optimally; the window may include strings with zero probability.')]:[]),row('Precision','Rounded to nine decimals; inclusive frequency tolerance 10⁻¹².')];
  },
};
const choices=["Yes", "No"] as const;
const half=runMathLab(mathLab,{p:'0.5',n:'8'});
export const guess=makeGuess({
  question:"A source sends |0⟩ or |1⟩ with chance 1/2 each. For n=8 draws, does the typical subspace fit in fewer than 8 qubits?",choices,answer:+half.find(r=>r.label==='Qubits for this frequency-window subspace')!.value<8?0:1,
  why:"Set the weight to 0.5 and the block to 8. Counts 3, 4 and 5 give 182 of 256 strings, which still needs 8 qubits: this source is incompressible.",
});
