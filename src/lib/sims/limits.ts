import { makeGuess } from '../guess.ts';
import { defaults, runMathLab, InputError, type MathLab } from './math-lab.ts';
import { c, H, apply1, abs2 } from '../quantum.ts';
const row=(label:string,value:string|number)=>({label,value:String(value)});
export const mathLab:MathLab={
  controls:[{key:"n",label:"Qubits",initial:"3",options:[{"value": "2", "label": "2"}, {"value": "3", "label": "3"}, {"value": "4", "label": "4"}]},
    {key:"s",label:"Mask integer",initial:"3",hint:"Enter an integer from 0 to 2ⁿ−1 for the chosen width (3, 7 or 15 is the largest)."}],
  run:v=>{
const n=+v.n,s=+v.s,N=2**n;
    if(!/^\d{1,2}$/.test(v.s.trim())||!Number.isInteger(s)||s<0||s>=N)throw new InputError("Mask must be a whole number from 0 to "+(N-1)+".");
    const parity=(x:number)=>x.toString(2).split('1').length%2===0?1:0;
    const psi=Array.from({length:N},(_,x)=>c((parity(s&x)?-1:1)/Math.sqrt(N)));
    let result=psi;for(let q=0;q<n;q++)result=apply1(result,H,q,n);
    const zOdds=psi.map(abs2),odds=result.map(abs2),max=odds.indexOf(Math.max(...odds));
    const zReadouts=zOdds.map(p=>p.toFixed(9));
    return [row('Basis outcomes',N),row('Z probability per string',zReadouts.every(p=>p===zReadouts[0])?zReadouts[0]:'Not uniform'),row('Hadamard output',max.toString(2).padStart(n,'0')),row('Ideal success',Math.max(...odds).toFixed(9)),row('Number of encoded bits',n),...zReadouts.map((p,x)=>row('Z probability '+x.toString(2).padStart(n,'0'),p)),row('Precision','Nine decimal places; tolerance 10⁻⁹')];
  },
};
const choices=["1/8", "1/3", "1"] as const;
const starting=runMathLab(mathLab,defaults(mathLab));
export const guess=makeGuess({
  question:"At the starting 3-qubit sign pattern, what is the Z probability of any one string?",choices,answer:choices.findIndex(x=>{const [a,b='1']=x.split('/');return Math.abs(+a/+b-Number(starting.find(r=>r.label==='Z probability per string')?.value))<1e-9;}),
  why:"Signs change amplitudes but not their squared magnitudes. In Z each of eight strings has chance 1/8.",
});
