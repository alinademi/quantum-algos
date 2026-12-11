import { makeGuess } from '../guess.ts';
import { binaryEntropy } from './entanglement-entropy.ts';
import { defaults, runMathLab, InputError, type MathLab } from './math-lab.ts';

export const families=['pure','white'] as const;
export type Family=typeof families[number];
/** Closed forms for a pure Schmidt pair and a Bell pair mixed with I/4. */
export function measureStudy(family:Family,p:number) {
  if (!families.includes(family) || !Number.isFinite(p) || p<0 || p>1)
    throw new InputError('Choose a listed state family and a weight from 0 to 1.');
  const pure=family==='pure'||p===1;
  const localEntropy=family==='pure'?binaryEntropy(p):1;
  const concurrence=family==='pure'?2*Math.sqrt(p*(1-p)):Math.max(0,(3*p-1)/2);
  const negativity=concurrence/2; // This equality is only for these two families.
  const formation=binaryEntropy((1+Math.sqrt(Math.max(0,1-concurrence**2)))/2);
  const entangled=concurrence>0;
  const pureEntropy=pure?localEntropy:null;
  return { pure,localEntropy,concurrence,negativity,formation,entangled,pureEntropy,
    distillable:pure?localEntropy:entangled?null:0,
    squashed:pure?localEntropy:entangled?null:0 };
}
const weights=[{value:'0',label:'0'},{value:'0.25',label:'1/4'},{value:'third',label:'1/3'},{value:'0.5',label:'1/2'},{value:'0.75',label:'3/4'},{value:'1',label:'1'}];
const fmt=(x:number)=>'≈ '+x.toFixed(6);
const ebits=(x:number|null)=>x===null?'Positive, exact value not computed':fmt(x)+' ebits';
export const mathLab:MathLab={
  controls:[
    {key:'family',label:'Two-qubit state family',initial:'white',options:[
      {value:'pure',label:'Pure Schmidt pair'},{value:'white',label:'Bell pair plus white noise'}]},
    {key:'p',label:'Schmidt population or Bell mixture weight',initial:'0.25',options:weights},
  ],
  run: v=>{
    const p=v.p==='third'?1/3:Number(v.p);
    const s=measureStudy(v.family as Family,p);
    return [
      {label:'State',value:v.family==='pure'?'√p |00⟩ + √(1−p) |11⟩':'p |Φ+⟩⟨Φ+| + (1−p) I/4'},
      {label:'Entropy of either reduced state',value:fmt(s.localEntropy)+' bits'},
      {label:'Entangled?',value:s.entangled?'Yes':'No'},
      {label:'Entropy of entanglement (pure state only)',value:s.pureEntropy===null?'Not a pure state.':ebits(s.pureEntropy)},
      {label:'Concurrence',value:fmt(s.concurrence)},
      {label:'Negativity (not logarithmic)',value:fmt(s.negativity)},
      {label:'Entanglement of formation',value:ebits(s.formation)},
      {label:'Distillable entanglement',value:ebits(s.distillable)},
      {label:'Squashed entanglement',value:ebits(s.squashed)},
      {label:'Precision',value:'Rounded to six decimal places; absolute numerical tolerance 10⁻¹⁰.'},
    ];
  },
};
const choices=['No','Yes'] as const;
const answer=runMathLab(mathLab,defaults(mathLab)).find(r=>r.label==='Entangled?')?.value;
export const guess=makeGuess({
  question:'The starting Bell-plus-noise state has one bit of entropy in each half. Is it entangled?',
  choices,answer:choices.findIndex(x=>x===answer),
  why:'At Bell mixture weight 1/4 the state is separable, even with one bit of local entropy. Increasing the weight past 1/3 (target Bell fidelity past 1/2) makes the negativity and concurrence positive.',
});
