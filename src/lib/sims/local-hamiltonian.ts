import { makeGuess } from '../guess.ts';
import { defaults, runMathLab, type MathLab } from './math-lab.ts';

const row=(label:string,value:string|number)=>({label,value:String(value)});
export const mathLab:MathLab={
  controls:[{key:"lambda",label:"Coupling",initial:"1",options:[{"value": "0.5", "label": "0.5"}, {"value": "1", "label": "1"}, {"value": "2", "label": "2"}]},
    {key:"s",label:"State",initial:"phi+",options:[{"value": "phi+", "label": "phi+"}, {"value": "phi-", "label": "phi-"}, {"value": "psi+", "label": "psi+"}, {"value": "psi-", "label": "psi-"}, {"value": "00", "label": "00"}]}],
  run:v=>{
const l=+v.lambda,s=v.s,w=s==='00'?[1,0,0,0]:s==='phi+'?[1,0,0,1]:s==='phi-'?[1,0,0,-1]:s==='psi+'?[0,1,1,0]:[0,1,-1,0],norm=w.reduce((a,x)=>a+x*x,0),zz=(w[0]**2-w[1]**2-w[2]**2+w[3]**2)/norm,xx=2*(w[0]*w[3]+w[1]*w[2])/norm;
return [row('Mean energy',(1-zz)/2+l*(1-xx)/2),row('Ground energy',0),row('Gap',Math.min(1,l))];
  },
};
const choices=["0", "0.5", "2"] as const;
const starting=runMathLab(mathLab,defaults(mathLab));
export const guess=makeGuess({
  question:"Starting Φ+ has what energy?",choices,answer:choices.findIndex(choice => choice === starting[0].value),
  why:"Both Pauli products have eigenvalue +1, so both penalties vanish.",
});
