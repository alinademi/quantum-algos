import test from 'node:test';
import assert from 'node:assert/strict';
import { lab as shor,guess as shorGuess } from './shor.ts';
import { lab as dlog,guess as dlogGuess } from './discrete-log.ts';
import { lab as abelian,guess as abelianGuess } from './abelian-hsp.ts';
import { lab as nonabelian,guess as nonabelianGuess } from './non-abelian-hsp.ts';
import { sample } from '../quantum.ts';
function close(actual:number,expected:number){assert.ok(Math.abs(actual-expected)<1e-10);}
test('every DLP prime menu: independent oracle-coset double sum, exact forbidden support',()=>{
 for(const r of [3,5,7])for(const s of [0,1,2]){
  const dist=dlog.run({r:String(r),s:String(s)})[0].distribution!;
  // Enumerate zero oracle output and compute the real pairwise Fourier density.
  const coset=Array.from({length:r*r},(_,i)=>[Math.floor(i/r),i%r]).filter(([a,b])=>(a-s*b)%r===0);
  assert.equal(coset.length,r);
  for(let i=0;i<r*r;i++){
   const [u,v]=[Math.floor(i/r),i%r];
   const expected=coset.reduce((sum,[a,b])=>sum+coset.reduce((x,[c,d])=>x+Math.cos(2*Math.PI*(u*(a-c)+v*(b-d))/r),0),0)/r**3;
   close(dist.p[i],expected);
   // Direct integer dot product among all points: no phase difference modulo r.
   const constant=coset.every(([a,b])=>(u*a+v*b)%r===0);
   assert.equal(dist.p[i],constant?1/r:0);
  }
  for(const u of [0,0.25,0.5,0.75,1-Number.EPSILON]){
   const counts=sample(dist.p,1,()=>u);counts.forEach((n,i)=>{if(n)assert.ok(dist.p[i]>0);});
  }
 }
 assert.equal(dlogGuess.answer,0);
});
test('every cyclic HSP coset: exact support from direct oracle and independent Fourier phases',()=>{
 for(const d of [1,2,3,4,6,12])for(const a of [0,1,5]){
  const [input,end]=abelian.run({d:String(d),a:String(a)}),coset=Array.from({length:12},(_,i)=>i).filter(x=>x%d===a%d);
  for(let y=0;y<12;y++){
   assert.equal(input.distribution!.p[y],coset.includes(y)?1/coset.length:0);
   const expected=coset.reduce((sum,x)=>sum+coset.reduce((acc,z)=>acc+Math.cos(2*Math.PI*y*(x-z)/12),0),0)/(12*coset.length);
   close(end.distribution!.p[y],expected);
   const constant=coset.every(x=>(y*(x-coset[0]))%12===0);
   assert.equal(end.distribution!.p[y],constant?coset.length/12:0);
  }
  for(const u of [0,0.25,0.5,0.75,1-Number.EPSILON])for(const dist of [input.distribution!,end.distribution!]){
   sample(dist.p,1,()=>u).forEach((n,i)=>{if(n)assert.ok(dist.p[i]>0);});
  }
 }
 assert.equal(abelianGuess.answer,1);
});
test('all four S3 subgroups: exact sign support, coset counts and independently known character-space weights',()=>{
 for(const H of ['Identity only','Reflection 0','Reflection 1','Reflection 2']){
  const step=nonabelian.run({H})[0],identity=H==='Identity only',p=step.distribution!.p;
  assert.deepEqual(p,identity?[1/6,1/6,2/3]:[1/3,0,2/3]);
  assert.equal(step.rows!.find(r=>r.label==='Cosets')!.value,identity?'6':'3');
  assert.equal(step.rows!.find(r=>r.label==='Subgroup size')!.value,identity?'1':'2');
 }
 assert.equal(nonabelianGuess.answer,0);assert.equal(shorGuess.answer,2);
});
test('the four menu-specific simulators reject unsupported/unsafe parameter combinations',()=>{
 for(const [N,a] of [['0','1'],['15','15'],['15','-2'],['NaN','2'],['Infinity','2']])assert.throws(()=>shor.run({N,a}),/Unsupported/);
 for(const [r,s] of [['4','1'],['0','1'],['3','3'],['3','-1']])assert.throws(()=>dlog.run({r,s}),/Unsupported/);
 for(const [d,a] of [['0','0'],['5','0'],['12','Infinity'],['6','-1']])assert.throws(()=>abelian.run({d,a}),/Unsupported/);
 assert.throws(()=>nonabelian.run({H:'Unknown'}),/Unsupported/);
});
