// Finite exact matrices, with controlled small-step Taylor action of exp(-itH).
import { c,add,scale,mul,matVec,abs,probs,type Matrix,type State } from '../quantum.ts';
import { range } from './algorithm-fourier.ts';
export const graph=(n:number,kind:string):Matrix=>range(n).map(i=>range(n).map(j=>c(+(i!==j&&(kind==='Hypercube'? ((i^j)&((i^j)-1))===0 : kind==='Complete'||Math.abs(i-j)===1||(kind==='Cycle'&&Math.abs(i-j)===n-1))))));
export function evolve(h:Matrix,s:State,time:number){
 const bound=Math.max(...h.map(r=>r.reduce((v,x)=>v+abs(x),0))),steps=Math.max(1,Math.ceil(Math.abs(time)*bound/.5)),dt=time/steps;
 for(let k=0;k<steps;k++){let term=s,out=s.slice();for(let j=1;j<=16;j++){term=matVec(h,term).map(x=>mul(c(0,-dt/j),x));out=out.map((x,i)=>add(x,term[i]));}s=out;}
 return s;
}
export const vertex=(n:number,i:number):State=>range(n).map(j=>c(+(i===j)));
export const subsets=(n:number,r:number):number[][]=>{const out:number[][]=[];function rec(a:number[],i:number){if(a.length===r){out.push(a);return;}for(let j=i;j<n;j++)rec([...a,j],j+1);}rec([],0);return out;};
