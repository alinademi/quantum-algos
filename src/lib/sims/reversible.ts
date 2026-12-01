import { makeGuess } from '../guess.ts';
import { choice,bits,bstate,ccx,sequence,details,row,type Lab } from './gate-lab.ts';
import { fredkin } from './fredkin.ts';
export const landauer=(t:number)=>{
 if(!Number.isFinite(t)||t<=0)throw new RangeError('Temperature must be finite and positive');
 return 1.380649e-23*t*Math.LN2;
};
// Uniform independent inputs give AND=1 with probability 1/4. H(input|output)=2-H(output).
const andErasure=2+.25*Math.log2(.25)+.75*Math.log2(.75);
export const lab:Lab={
 controls:[choice('input','a,b,target',['110',...bits(3).filter(x=>x!=='110')]),choice('gate','Reversible gate',['Toffoli','Fredkin']),choice('temp','Erasure temperature (K)',['300','77','4','1'])],
 run:v=>{const o=v.gate==='Fredkin'?fredkin:ccx(0,1,2),steps=sequence(bstate(v.input),[o,o],v.gate==='Fredkin'?'The conditional exchange is reversed; all three inputs return.':'Both controls return unchanged.');const [a,b,t]=[...v.input].map(Number),out=steps[1].state!.findIndex(z=>z.re*z.re+z.im*z.im>.99).toString(2).padStart(3,'0');steps[1].rows=[...(steps[1].rows??[]),row('Output bits',out),row('Third bit logic',v.gate==='Toffoli'?(t?'NAND(a,b)':'AND(a,b)'):!t?'AND(a,b)':!b?'NOT a':'Conditional swap')];for(const step of steps.slice(1))step.rows=[...(step.rows??[]),row('Logical erasure','0 logical bits lost; no positive erasure bound. Hardware may dissipate heat.')];return [details('Irreversible AND','Uniform independent inputs have two bits of entropy; AND keeps only H(1/4). If the originals are discarded, the lost information is 2 − H(1/4) bits on average. The heat bound below is an ideal average lower bound for an erased independent unbiased bit with an initially uncorrelated thermal reservoir, not heat per AND gate.',[row('AND',+v.input[0]&+v.input[1]),row('Bits lost if only AND output is retained (uniform inputs)',andErasure),row('Landauer average heat bound per independent unbiased bit (J)',landauer(+v.temp).toExponential(4))]),...steps] }
};
const guessOutputs=['001','110','111'];
export const guess=makeGuess({question:'What is the output of one Toffoli on input 110?',choices:guessOutputs,answer:guessOutputs.indexOf(lab.run({input:'110',gate:'Toffoli',temp:'300'})[2].rows!.find(r=>r.label==='Output bits')!.value),why:'Both controls are 1, so Toffoli flips target 0 to 1 without changing either control.'});
