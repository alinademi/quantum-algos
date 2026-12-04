import { makeGuess } from '../guess.ts';
import { defaults, runMathLab, type MathLab } from './math-lab.ts';
import { entropy, binaryEntropy } from './entanglement-entropy.ts';
const row=(label:string,value:string|number)=>({label,value:String(value)});
const fmt=(x:number)=>String(Number(x.toFixed(9)));
export const mathLab:MathLab={
  controls:[{key:"T",label:"Bath temperature (K)",initial:"300",options:[{"value": "200", "label": "200"}, {"value": "300", "label": "300"}, {"value": "400", "label": "400"}]},
    {key:"p",label:"Initial probability of 0",initial:"0.5",options:[{"value": "0", "label": "0"}, {"value": "0.25", "label": "0.25"}, {"value": "0.5", "label": "0.5"}, {"value": "0.75", "label": "0.75"}, {"value": "1", "label": "1"}]},
    {key:"n",label:"Independent bits",initial:"1",options:[{"value": "1", "label": "1"}, {"value": "10", "label": "10"}, {"value": "1000", "label": "1000"}]}],
  run:v=>{
const T=+v.T,p=+v.p,n=+v.n,h=binaryEntropy(p),heat=1.380649e-23*T*Math.LN2*h*n;
    return [row('Start','n independent degenerate bits; reset all to 0'),row('Initial entropy (bits)',fmt(n*h)),row('Heat lower bound (J)',heat.toExponential(9)),row('Fair one-bit scale kBT ln 2 (J)',(1.380649e-23*T*Math.LN2).toExponential(9)),row('Precision','Nine decimal places for bits; ten significant digits for nonzero joules.')];
  },
};
const choices=["81% of the fair-bit cost", "75% of the fair-bit cost", "The same as a fair bit"] as const;
const biased=Object.fromEntries(runMathLab(mathLab,{T:'300',p:'0.75',n:'1'}).map(r=>[r.label,r.value]));
const pct=Math.round(100*+biased['Heat lower bound (J)']/+biased['Fair one-bit scale kBT ln 2 (J)']);
export const guess=makeGuess({
  question:"A bit is 0 with chance 3/4 and the bias is known, but there is no saved copy. How does its ideal reset heat bound compare with a fair bit at the same temperature?",choices,answer:choices.findIndex(c=>c.startsWith(pct+'%')),
  why:"Set the initial probability of 0 to 0.75. The ideal bound follows the entropy h₂(3/4)≈0.811, not the probability 0.75.",
});
