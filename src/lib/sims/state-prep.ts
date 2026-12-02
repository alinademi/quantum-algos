import { makeGuess } from '../guess.ts';
import { c,RY,basis,probs } from '../quantum.ts';
import { choice,op,control,sequence,row,fidelity,type Lab } from './gate-lab.ts';
export function treeWeights(p:number[]){
 const branches=[p[0]+p[1],p[2]+p[3]];
 return {branches,conditional:p.map((w,i)=>branches[i>>1]===0?null:w/branches[i>>1])};
}
export const lab:Lab={controls:[choice('p','Target probabilities',['0.1,0.2,0.3,0.4','0,0,0.5,0.5','0.25,0.25,0.25,0.25','1,0,0,0','0,1,0,0','0,0,0,1'])],run:v=>{
 const p=v.p.split(',').map(Number),q=treeWeights(p).branches[1],a=(one:number,total:number)=>total===0?0:2*Math.asin(Math.sqrt(Math.min(1,one/total))),s=sequence(basis(2,0),[op('First split',RY(a(q,1)),0),op('Branch 0',control(RY(a(p[1],p[0]+p[1])),1,0),0,1),op('Branch 1',control(RY(a(p[3],q)),1,1),0,1)]);s.at(-1)!.rows=[row('Target fidelity |⟨ψ|φ⟩|²',fidelity(s.at(-1)!.state!,p.map(x=>c(Math.sqrt(x)))))];return s;
}};

const branch = probs(lab.run({p:'0.1,0.2,0.3,0.4'})[1].state!).slice(2).reduce((a,b)=>a+b,0);
export const guess = makeGuess({question:'For target weights 0.1, 0.2, 0.3, 0.4, what is the first qubit’s ideal chance of 1 after the first split?',choices:['0.4','0.5','0.7'],answer:[.4,.5,.7].findIndex(p=>Math.abs(p-branch)<1e-10),why:'The final two desired leaves belong to the first-bit 1 branch, so the first split assigns it 0.3+0.4=0.7.'});
