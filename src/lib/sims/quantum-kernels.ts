import { makeGuess } from '../guess.ts';
import { defaults } from './gate-lab.ts';
import { RY,matVec,ket0,tensor } from '../quantum.ts';
import { choice,deg,sequence,gate,op,control,SWAP,distribution,row,probability,fidelity,type Lab } from './gate-lab.ts';
export const lab:Lab={controls:[choice('x','First angle (degrees)',['0','45','90','135','180']),choice('y','Second angle (degrees)',['0','45','90','135','180'])],run:v=>{
 const a=matVec(RY(deg(v.x)),ket0()),b=matVec(RY(deg(v.y)),ket0()),k=fidelity(a,b),s=sequence(tensor(ket0(),tensor(a,b)),[gate('H'),op('Controlled SWAP',control(SWAP),0,1,2),gate('H')],'Measure only helper q0.','helper |0⟩ and two angle-encoded features',[0]),p=probability(s.at(-1)!.state!,0,0);
 const out=distribution('SWAP-test ancilla','Fresh copies of both feature states and the helper are used for each shot.',['0','1'],[p,1-p],[row('Fidelity kernel |⟨ψ|φ⟩|²',2*p-1),row('Squared overlap',k),row('Analytic kernel',Math.cos((deg(v.x)-deg(v.y))/2)**2)],[0]);
 out.estimate={label:'kernel estimate (unclipped)',values:[1,-1]};return [...s,out];
}};

const steps = lab.run({...defaults(lab), ...{"x":"0","y":"180"}});
export const guess = makeGuess({
 question: "For angles 0 and 180 degrees, what is helper-zero probability?",
 choices: ["0.5","0","1"],
 answer: Math.abs(steps.at(-1)!.distribution!.p[0]-.5)<1e-12?0:-1,
 why: "Orthogonal states have zero kernel but helper zero occurs half the time.",
});
