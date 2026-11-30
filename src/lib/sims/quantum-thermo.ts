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
const choices=["Yes", "No"] as const;
const starting=runMathLab(mathLab,defaults(mathLab));
export const guess=makeGuess({
  question:"Does a fair bit at 300 K have a positive minimum reset heat?",choices,answer:+starting.find(r=>r.label==='Heat lower bound (J)')!.value>0?0:1,
  why:"A fair bit loses one bit of entropy on reset. The bath must receive at least kBT ln 2 of heat.",
});
