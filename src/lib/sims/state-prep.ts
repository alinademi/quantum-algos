import { c,RY,basis } from '../quantum.ts';
import { choice,op,control,sequence,row,fidelity,type Lab } from './gate-lab.ts';
export const lab:Lab={controls:[choice('p','Target probabilities',['0.1,0.2,0.3,0.4','0,0,0.5,0.5','0.25,0.25,0.25,0.25','1,0,0,0','0,1,0,0','0,0,0,1'])],run:v=>{
 const p=v.p.split(',').map(Number),q=p[2]+p[3],a=(one:number,total:number)=>total===0?0:2*Math.asin(Math.sqrt(Math.min(1,one/total))),s=sequence(basis(2,0),[op('First split',RY(a(q,1)),0),op('Branch 0',control(RY(a(p[1],p[0]+p[1])),1,0),0,1),op('Branch 1',control(RY(a(p[3],q)),1,1),0,1)]);s.at(-1)!.rows=[row('Target fidelity |⟨ψ|φ⟩|²',fidelity(s.at(-1)!.state!,p.map(x=>c(Math.sqrt(x)))))];return s;
}};
