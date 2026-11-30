import { makeGuess } from '../guess.ts';
import { defaults, runMathLab, type MathLab } from './math-lab.ts';
import { entropy, binaryEntropy } from './entanglement-entropy.ts';
const row=(label:string,value:string|number)=>({label,value:String(value)});
const fmt=(x:number)=>String(Number(x.toFixed(9)));
export const mathLab:MathLab={
  controls:[{key:"angle",label:"Angle θ (degrees)",initial:"45",options:[{"value": "0", "label": "0"}, {"value": "30", "label": "30"}, {"value": "45", "label": "45"}, {"value": "60", "label": "60"}, {"value": "90", "label": "90"}]},
    {key:"basis",label:"Basis on B",initial:"Z",options:[{"value": "Z", "label": "Z"}, {"value": "X", "label": "X"}]}],
  run:v=>{
const t=+v.angle*Math.PI/180,c=Math.cos(t),s=Math.sin(t),a=v.basis==='Z'?1:.5,b=v.basis==='Z'?c*c:(c+s)**2/2;
    const i=binaryEntropy((1+Math.abs(c))/2),j=binaryEntropy((a+b)/2)-(binaryEntropy(a)+binaryEntropy(Math.min(1,b)))/2;
    return [row('State','Equal mixture of |0⟩|0⟩ and |1⟩(cos θ |0⟩+sin θ |1⟩)'),row('Total mutual information',fmt(i)),row('Classical information from chosen measurement',fmt(j)),row('Fixed-measurement gap (upper bound on discord)',fmt(i-j)),row('Discord on B positive?',+v.angle>0&&+v.angle<90?'Yes':'No'),row('Entangled?','No'),row('Precision','Bits, rounded to nine decimal places.')];
  },
};
const choices=["Yes", "No"] as const;
const starting=runMathLab(mathLab,defaults(mathLab));
export const guess=makeGuess({
  question:"For θ=45°, is this separable state discordant on B?",choices,answer:choices.indexOf(starting.find(r=>r.label==='Discord on B positive?')!.value as typeof choices[number]),
  why:"At 45° the two pure states on B are nonorthogonal and distinct. They cannot be diagonal in the same basis.",
});
