import { makeGuess } from '../guess.ts';
import { defaults } from './gate-lab.ts';
import { RX,RY,ket0,matVec } from '../quantum.ts';
import { choice,stateStep,row,details,type Lab } from './gate-lab.ts';
import { expectation,twoTerm } from './algorithm-hamiltonian.ts';
export const lab:Lab={controls:[choice('g','X coefficient',['0.5','-2','0','1','2'])],run:v=>{
 const g=+v.g,H=twoTerm(g,1),deriv=(R:(x:number)=>ReturnType<typeof RX>)=>(expectation(matVec(R(Math.PI/2),ket0()),H)-expectation(matVec(R(-Math.PI/2),ket0()),H))/2;
 const x=deriv(RX),y=deriv(RY),t=g===0?0:Math.atan2(-g,-1),s=matVec(RY(t),ket0());return [details('Candidate gradients','Exact derivative per radian at zero.',[row('X gradient',x),row('Y gradient',y),row('Selected operator',g===0?'none':'Y')]),stateStep('After reoptimization',g===0?'Both gradients vanish here; the greedy procedure stops even though this is not the ground state.':'The one selected angle is optimized exactly.',s,[row('Energy',expectation(s,H)),row('Exact lower bound',-Math.hypot(1,g))])].map(step=>({...step,start:'|0⟩ before a candidate rotation'}));
}};

const steps = lab.run({...defaults(lab), ...{"g":"0"}});
export const guess = makeGuess({
 question: "With coupling g=0, which operator is chosen?",
 choices: ["None","X","Y"],
 answer: steps[0].rows![2].value==='none'?0:steps[0].rows![2].value==='X'?1:2,
 why: "Both candidate gradients vanish at the starting eigenstate.",
});
