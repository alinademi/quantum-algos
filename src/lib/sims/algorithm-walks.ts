// Finite exact matrices, with controlled small-step Taylor action of exp(-itH).
import { c,add,scale,mul,matVec,type Matrix,type State } from '../quantum.ts';
import { range } from './algorithm-fourier.ts';
const graphKinds=['Path','Cycle','Complete','Hypercube'];
// Dense adjacency and the local numerical walk have a small, explicit budget.
const maxVertices=1024;
const size=(n:number)=>Number.isSafeInteger(n)&&n>=1&&n<=maxVertices;
const finite=(s:State)=>{
 if(!Array.isArray(s))return false;
 for(const x of s)if(!x||!Number.isFinite(x.re)||!Number.isFinite(x.im))return false;
 return true;
};
export function graph(n:number,kind:string):Matrix{
 if(!size(n)||!graphKinds.includes(kind)||(kind==='Hypercube'&&!Number.isInteger(Math.log2(n))))throw new RangeError('invalid graph size or kind');
 // n <= 1024, so vertex labels are exact under 32-bit XOR.
 return range(n).map(i=>range(n).map(j=>c(+(i!==j&&(kind==='Hypercube'?((i^j)&((i^j)-1))===0:kind==='Complete'||Math.abs(i-j)===1||(kind==='Cycle'&&Math.abs(i-j)===n-1))))));
}
export function evolve(h:Matrix,s:State,time:number){
 if(!Array.isArray(h)||!size(h.length)||!finite(s)||s.length!==h.length||!Number.isFinite(time))throw new RangeError('invalid walk matrix, state or time');
 for(const r of h)if(!finite(r)||r.length!==h.length)throw new RangeError('invalid walk matrix row');
 // Real diagonal and exact complex conjugate symmetry. The state need not
 // be normalized: the unitary action is linear on finite vectors.
 for(let i=0;i<h.length;i++)for(let j=i;j<h.length;j++)if(h[i][j].re!==h[j][i].re||h[i][j].im!==-h[j][i].im)throw new RangeError('walk Hamiltonian must be Hermitian');
 if(time===0)return s.slice();
 const bound=Math.max(...h.map(r=>r.reduce((v,x)=>v+Math.hypot(x.re,x.im),0)));
 const steps=Math.max(1,Math.ceil(Math.abs(time)*bound/.5));
 // Each step has 16 dense matrix-vector products; limit scalar visits before
 // iteration, including overflow in a finite time times a finite row bound.
 if(!Number.isSafeInteger(steps)||steps*h.length*h.length>1000000)throw new RangeError('walk evolution exceeds finite work budget');
 const dt=time/steps,small=h.map(r=>r.map(x=>scale(x,dt)));
 // Pre-scale H when safe, but a subnormal or zero scaled component can
 // erase a representable transition. For that case retain H until after
 // matVec, then scale by dt before dividing by the Taylor order.
 const tiny=Math.abs(dt)<1&&h.some((r,i)=>r.some((x,j)=>
  (x.re!==0&&Math.abs(small[i][j].re)<2**-1022)||(x.im!==0&&Math.abs(small[i][j].im)<2**-1022)));

 for(let k=0;k<steps;k++){
  let term=s,out=s.slice();
  for(let j=1;j<=16;j++){
   term=tiny?matVec(h,term).map(x=>scale(mul(c(0,-1),scale(x,dt)),1/j)):matVec(small,term).map(x=>mul(c(0,-1/j),x));
   if(!finite(term))throw new RangeError('walk intermediate exceeds finite representation');
   out=out.map((x,i)=>add(x,term[i]));
  }
  if(!finite(out))throw new RangeError('walk result exceeds finite representation');
  s=out;
 }
 return s;
}
export function vertex(n:number,i:number):State{
 if(!size(n)||!Number.isSafeInteger(i)||i<0||i>=n)throw new RangeError('invalid vertex size or index');
 return range(n).map(j=>c(+(i===j)));
}
export const subsets=(n:number,r:number):number[][]=>{const out:number[][]=[];function rec(a:number[],i:number){if(a.length===r){out.push(a);return;}for(let j=i;j<n;j++)rec([...a,j],j+1);}rec([],0);return out;};
