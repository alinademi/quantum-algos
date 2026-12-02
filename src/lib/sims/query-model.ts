import { makeGuess } from '../guess.ts';
import { defaults, runMathLab, InputError, type MathLab } from './math-lab.ts';
import { c, H, apply1, abs2 } from '../quantum.ts';
const row=(label:string,value:string|number)=>({label,value:String(value)});
export const mathLab:MathLab={
  controls:[{key:"n",label:"Input bits",initial:"3",options:[{"value": "2", "label": "2"}, {"value": "3", "label": "3"}, {"value": "4", "label": "4"}]},
    {key:"s",label:"Mask integer",initial:"3",hint:"Enter an integer from 0 to 2ⁿ−1 for the chosen width (3, 7 or 15 is the largest)."}],
  run:v=>{
const n=+v.n,s=+v.s,N=1<<n;
    if(!/^\d{1,2}$/.test(v.s.trim())||!Number.isInteger(s)||s<0||s>=N)throw new InputError("Mask must be a whole number from 0 to "+(N-1)+".");
    const f=(x:number)=>((s&x).toString(2).split('1').length-1)%2;
    const answers=Array.from({length:n},(_,i)=>f(1<<(n-i-1))).join('');
    let state=Array.from({length:N},(_,x)=>c((f(x)?-1:1)/Math.sqrt(N)));
    for(let q=0;q<n;q++)state=apply1(state,H,q,n);
    const p=state.map(abs2),k=p.indexOf(Math.max(...p));
    return [row('Coordinate query answers',answers),row('Classical exact query count',n),row('Coherent query count',1),row('Quantum output',k.toString(2).padStart(n,'0')),row('Ideal probability',p[k].toFixed(9)),row('Precision','Nine decimal places; tolerance 10⁻⁹')];
  },
};
const choices=["1", "3", "8"] as const;
const starting=runMathLab(mathLab,defaults(mathLab));
export const guess=makeGuess({
  question:"At the starting mask, how many coherent oracle calls does the ideal Bernstein–Vazirani circuit use?",choices,answer:choices.findIndex(x=>x===starting.find(r=>r.label==='Coherent query count')?.value),
  why:"Three coordinate queries find the mask classically. The promise allows the coherent circuit to recover it in one phase query.",
});
