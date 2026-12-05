import { c } from '../quantum.ts';
import { makeGuess } from '../guess.ts';
import { entropy, eigenvalues } from './entanglement-entropy.ts';
import { defaults, runMathLab, InputError, type MathLab } from './math-lab.ts';

/** rho on |00>, |11>, with populations p, 1-p and coherence r sqrt(p(1-p)). */
export function entropyStudy(p: number, r: number) {
  if (![p,r].every(x => Number.isFinite(x) && x >= 0 && x <= 1))
    throw new InputError('Population and coherence must be between 0 and 1.');
  const pure=p===0 || p===1 || r===1;
  const off=r*Math.sqrt(p*(1-p));
  const block=[[c(p),c(off)],[c(off),c(1-p)]];
  const spectrum=[...(pure ? [1,0] : eigenvalues(block)),0,0];
  return {
    off, spectrum, localSpectrum:[p,1-p], pure,
    jointEntropy:entropy(spectrum), localEntropy:entropy([p,1-p]),
    zEntropy:entropy([p,1-p]), entanglement:pure ? entropy([p,1-p]) : null,
  };
}
const options=(xs:string[])=>xs.map(value=>({value,label:value}));
const fmt=(x:number)=>'≈ '+x.toFixed(6);
const bits=(x:number)=>fmt(x)+' bits';
export const mathLab:MathLab={
  controls:[
    {key:'p',label:'Population of |00⟩',initial:'0.5',options:options(['0','0.25','0.5','0.75','1'])},
    {key:'r',label:'Remaining coherence (fraction of pure value)',initial:'1',options:options(['0','0.5','1'])},
  ],
  run: v=>{
    const p=Number(v.p),s=entropyStudy(p,Number(v.r));
    return [
      {label:'Basis populations (00, 01, 10, 11)',value:'['+[p,0,0,1-p].join(', ')+']'},
      {label:'Off-diagonal 00 ↔ 11 coherence',value:fmt(s.off)},
      {label:'Joint eigenvalues',value:'≈ ['+s.spectrum.map(x=>x.toFixed(6)).join(', ')+']'},
      {label:'Joint von Neumann entropy',value:bits(s.jointEntropy)},
      {label:'Joint state pure?',value:s.pure?'Yes':'No'},
      {label:'Shannon entropy of both Z-basis outcomes',value:bits(s.zEntropy)},
      {label:'Eigenvalues of either reduced state',value:'['+s.localSpectrum.join(', ')+']'},
      {label:'Entropy of either reduced state',value:bits(s.localEntropy)},
      {label:'Entropy of entanglement',value:s.entanglement===null?'Not defined by the marginal entropy for a mixed pair.':fmt(s.entanglement)+' ebits'},
      {label:'Precision',value:'Rounded to six decimal places. Display tolerance 10⁻⁶. Internal comparison tolerance 10⁻¹⁰.'},
    ];
  },
};
const choices=['≈ 0.000000 bits','≈ 1.000000 bits','≈ 2.000000 bits'] as const;
const answer=runMathLab(mathLab,defaults(mathLab)).find(r=>r.label==='Joint von Neumann entropy')?.value;
export const guess=makeGuess({
  question:'The starting pair is a pure Bell state. What is the entropy of the whole pair?',
  choices,answer:choices.findIndex(x=>x===answer),
  why:'The starting coherent pair is one pure state, with a single nonzero eigenvalue 1. Turn coherence to 0 to see a mixed pair with the same measurement odds but greater entropy.',
});
