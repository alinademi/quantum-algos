import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { c, norm2, type State } from '../quantum.ts';
import * as f from './algorithm-fourier.ts';
import { exactFourierSupport } from './fourier-support.ts';
import { sequence } from './gate-lab.ts';

// Stops whose sim, tool or page imports algorithm-fourier.ts or fourier-support.ts.
// Naming them makes this a grouped test, so the audit evidence checker attaches it
// only to these stops, not to every stop that uses quantum.ts.
const consumers=['abelian-hsp','amplitude-amplification','amplitude-estimation','analog-simulation',
 'bernstein-vazirani','collision-finding','condensed-matter','ctqw','deutsch-jozsa','discrete-log',
 'dqi','element-distinctness','glued-trees','gradient-estimation','graph-queries','grover',
 'iterative-qpe','mc-speedup','minimum-finding','nand-tree','option-pricing','order-finding',
 'phase-estimation','qft','qpca','quantum-counting','quantum-walks','regev-factoring','shor','simon',
 'simon-attacks','simulation','spatial-search','szegedy-walk','triangle-finding'];

test('every named consumer is a built stop',()=>{
 for(const id of consumers)assert.ok(existsSync(`src/content/stops/${id}.mdx`),id);
});

const close=(a:number,b:number,t=1e-12)=>assert.ok(Math.abs(a-b)<=t,`${a} != ${b}`);
test('range and equal positive dimension enforce finite integer allocation domains',()=>{
 assert.deepEqual(f.range(0),[]);
 assert.deepEqual(f.uniform(1),[c(1)]);
 const u=f.uniform(3); close(norm2(u),1); u.forEach(x=>close(x.re,1/Math.sqrt(3)));
 for(const n of [0,-1,.5,NaN,Infinity])assert.throws(()=>f.uniform(n),RangeError);
 for(const n of [-1,.5,NaN,Infinity,100001])assert.throws(()=>f.range(n),RangeError);
 assert.throws(()=>f.uniform(100001),RangeError);
 assert.throws(()=>f.fourier(1025),RangeError);
 assert.throws(()=>f.phaseRegister(100001,0),RangeError);
 assert.throws(()=>f.phaseOdds(131072,0),RangeError);
 assert.throws(()=>f.periodOdds(100001,2),RangeError);
});

test('parity agrees with independent binary digit count for all safe integer bit positions',()=>{
 const expected=(x:number)=>[...x.toString(2)].filter(v=>v==='1').length%2;
 const cases=[0,1,3,Number.MAX_SAFE_INTEGER,Number.MAX_SAFE_INTEGER-1,2**32+17];
 for(let k=0;k<=52;k++) cases.push(2**k,2**k-1);
 for(const x of cases)assert.equal(f.parity(x),expected(x),String(x));
 for(const x of [-1,.5,NaN,Infinity,Number.MAX_SAFE_INTEGER+1])assert.throws(()=>f.parity(x),RangeError);
});

test('large signed Fourier phase exponents reduce exactly before support arithmetic',()=>{
 const max=Number.MAX_SAFE_INTEGER;
 for(const den of [2,5,10])for(const x of [max,-max,max-1,-max+1,max-6,-max+6]){
  const r=Number((BigInt(x)%BigInt(den)+BigInt(den))%BigInt(den));
  const z=r===0?c(1):2*r===den?c(-1):c(Math.cos(2*Math.PI*r/den),Math.sin(2*Math.PI*r/den));
  for(let n=1;n<=5;n++)for(const reverse of [false,true]){
   const M=2**n,s=Array.from({length:M},(_,j)=>c((j%2?z.re:1)/Math.sqrt(M),(j%2?z.im:0)/Math.sqrt(M)));
   const steps=sequence(s,f.qftOps(n,reverse));
   exactFourierSupport(n,reverse,Array.from({length:M},(_,j)=>j%2?x:0),den,steps);
   const out=steps.at(-1)!.state!;
   // Independently, alternating sequence is A+B(-1)^k. Geometric sums
   // select just y=0 and y=M/2 for either Fourier sign.
   assert.deepEqual(out.filter((_,j)=>j!==0&&j!==M/2),Array(M-2).fill(c(0)));
   close(out[0].re,(1+z.re)/2);close(out[0].im,z.im/2);
   close(out[M/2].re,(1-z.re)/2);close(out[M/2].im,-z.im/2);
   if(r===0)assert.deepEqual(out[M/2],c(0));
   if(2*r===den)assert.deepEqual(out[0],c(0));
   close(norm2(out),1);
  }
 }
});

test('exact support rejects holes, malformed phases and nonfinite states without clipping them',()=>{
 const s=[c(Math.SQRT1_2),c(Math.SQRT1_2)],ops=f.qftOps(1);
 for(const exponents of [Array(2),[0,,],[0,NaN],[0,1.1],[0,Number.MAX_SAFE_INTEGER+1]] as (number|null)[][]){
  assert.throws(()=>exactFourierSupport(1,false,exponents,1,sequence(s,ops)),RangeError);
 }
 const bad=sequence(s,ops);bad[1].state![1]=c(NaN);
 assert.throws(()=>exactFourierSupport(1,false,[0,0],1,bad),RangeError);
 const sparse=sequence(s,ops);sparse[1].state=Array(2);
 assert.throws(()=>exactFourierSupport(1,false,[0,0],1,sparse),RangeError);
 const basis:State=[c(1),c(0)],valid=sequence(basis,ops);
 exactFourierSupport(1,false,[0,null],1,valid);close(norm2(valid[1].state!),1);
});

test('supported boundaries, signed phase grid and modular integer results remain valid',()=>{
 const n=100000,r=f.range(n);assert.equal(r.length,n);assert.equal(r.at(-1),n-1);
 const u=f.uniform(n);assert.equal(u.length,n);close(norm2(u),1,1e-10);
 assert.deepEqual(f.fourier(1),[[c(1)]]);
 for(const [phi,index] of [[-3/8,5],[13/8,5],[-1,0],[0,0]]) {
  assert.deepEqual(f.phaseOdds(8,phi),Array.from({length:8},(_,i)=>+(i===index)));
 }
 const M=16,phi=-.137,p=f.phaseOdds(M,phi);
 for(let y=0;y<M;y++){
  let re=0,im=0;
  for(let k=0;k<M;k++){const angle=2*Math.PI*k*(phi-y/M);re+=Math.cos(angle)/M;im+=Math.sin(angle)/M;}
  close(p[y],re*re+im*im);assert.ok(p[y]>0);
 }
 assert.deepEqual(f.orbit(-2,15),[1,13,4,7]);
 assert.equal(f.powMod(-2,123,15),Number(((-2n)**123n%15n+15n)%15n));
 assert.deepEqual(f.convergents(13,8),[[1,1],[2,1],[3,2],[5,3],[13,8]]);
});
