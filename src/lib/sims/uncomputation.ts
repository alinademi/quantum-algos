import { makeGuess } from '../guess.ts';
import { Z } from '../quantum.ts';
import { choice,product,ccx,cx,gate,sequence,op,control,runOps,measurementDistribution,distribution,row,type Lab } from './gate-lab.ts';
export const interferenceOps=(clear:boolean)=>[ccx(0,1,2),cx(2,3),...(clear?[ccx(0,1,2)]:[]),op('CZ',control(Z),0,1),gate('H',0),gate('H',1)];
export function interference(clear:boolean){const state=runOps(product('+','+','0','−'),interferenceOps(clear));return measurementDistribution(state,[0,1]).p;}
export const lab:Lab={
 controls:[choice('clear','Uncompute scratch?',['Yes','No'])],
 run:v=>{const clear=v.clear==='Yes',start='|+⟩ |+⟩ |0⟩ |−⟩',s=sequence(product('+','+','0','−'),interferenceOps(clear),clear?'The scratch is clear; the data interfere to give 00.':'The scratch stores which input was 11, spoiling interference.',start,[0,1]);return [...s,{...distribution('Measure data only',clear?'Cleanup restores interference.':'The retained record spoils interference.',['00','01','10','11'],interference(clear),[row('Probability of 00',interference(clear)[0])],[0,1]),start}];}
};

/** Display rounded ideal probabilities, without rounding the weights used for sampling. */
export const idealPercent=(p:number)=>Number((100*p).toPrecision(6))+'%';
const probabilityChoices=[1,5/8,1/4];
const probabilityLabels=['100%','62.5%','25%'];
export const guess=makeGuess({question:'Without clearing the scratch, what is the ideal probability of data outcome 00?',choices:probabilityLabels,answer:probabilityChoices.findIndex(p=>Math.abs(p-interference(false)[0])<1e-12),why:'The two orthogonal scratch records contribute squared amplitudes 9/16 and 1/16.'});
export const circuitGuess=makeGuess({question:'After compute, kick back, uncompute, CZ and the final Hadamards, what is the ideal probability of data outcome 00?',choices:probabilityLabels,answer:probabilityChoices.findIndex(p=>Math.abs(p-interference(true)[0])<1e-12),why:'The scratch is clean and the phases cancel, so the Hadamards return both data bits to zero.'});
