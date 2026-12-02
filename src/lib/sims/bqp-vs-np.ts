import { makeGuess } from '../guess.ts';
import { defaults, runMathLab, type MathLab } from './math-lab.ts';

const row=(label:string,value:string|number)=>({label,value:String(value)});
export const mathLab:MathLab={
  controls:[{key:"n",label:"Witness bits",initial:"8",options:[{"value": "4", "label": "4"}, {"value": "8", "label": "8"}, {"value": "12", "label": "12"}, {"value": "16", "label": "16"}]}],
  run:v=>{
const N=2**(+v.n),k=Math.ceil(2*N/3)-1,theta=Math.asin(1/Math.sqrt(N));
    const prob=(r:number)=>Math.sin((2*r+1)*theta)**2;
    let j=0;while(prob(j)<2/3)j++;
    return [row('Candidate witnesses',N),row('Classical fixed budget',k),row('Grover phase-query budget',j),row('Classical ideal success',((k+1)/N).toFixed(9)),row('Quantum ideal success',prob(j).toFixed(9)),row('Model','One marked witness; classical uniformly random query order; final candidate can be an unverified guess. Not a SAT runtime lower bound.')];
  },
};
const choices=["8", "16", "256"] as const;
const starting=runMathLab(mathLab,defaults(mathLab));
export const guess=makeGuess({
  question:"When eight witness bits are used, how many possible assignments are in the search space?",choices,answer:choices.findIndex(x=>x===starting.find(r=>r.label==='Candidate witnesses')?.value),
  why:"Eight independent binary choices give 2⁸ = 256 possible strings; a smaller query exponent still grows exponentially.",
});
