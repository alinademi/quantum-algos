import test from 'node:test';
import assert from 'node:assert/strict';
import {lab as amp,guess as ampGuess} from './amplitude-amplification.ts';
import {lab as count,guess as countGuess} from './quantum-counting.ts';
import {lab as ae,guess as aeGuess} from './amplitude-estimation.ts';
import {lab as min,guess as minGuess} from './minimum-finding.ts';
import {decoded,estimateOdds,groverChance} from './algorithm-search.ts';
import {abs2,norm2} from '../quantum.ts';
import type {Lab,Step} from './gate-lab.ts';
const near=(a:number,b:number,tol=1e-10)=>assert.ok(Math.abs(a-b)<tol,a+' != '+b);
function* combinations(lab:Lab,i=0,v:Record<string,string>={}):Generator<Record<string,string>>{
 if(i===lab.controls.length){yield v;return;}
 const c=lab.controls[i];for(const o of c.options)yield* combinations(lab,i+1,{...v,[c.key]:o.value});
}
const row=(s:Step,k:string)=>s.rows!.find(r=>r.label===k)!.value;

test('amplification signed sectors and exact support from full independent 100-item integer matrices',()=>{
 // Each menu p is M/100. Full 100-dimensional integer diffusion matrix is
 // 2J−100I; independently aggregate its two symmetric sectors.
 const N=100,n=BigInt(N),diff=Array.from({length:N},(_,i)=>Array.from({length:N},(_,j)=>i===j?2n-n:2n));
 for(const v of combinations(amp)){
  const M=Math.round(+v.p*N),steps=amp.run(v);let x=Array<bigint>(N).fill(1n),d=1n;
  for(let j=0;j<steps.length;j++){
   const b=x.slice(M).reduce((s,a)=>s+a,0n),g=x.slice(0,M).reduce((s,a)=>s+a,0n);
   const a=steps[j].state!,bad=M===N?0:Number(b)/Number(d)/Math.sqrt(N*(N-M)),good=M===0?0:Number(g)/Number(d)/Math.sqrt(N*M);
   assert.equal(abs2(a[0])===0,b===0n);assert.equal(abs2(a[1])===0,g===0n);
   near(a[0].re,bad);near(a[1].re,good);near(norm2(a),1);near(+row(steps[j],'Good probability'),good*good,1e-6);
   const oracle=x.map((z,i)=>i<M?-z:z);x=diff.map(r=>r.reduce((s,w,i)=>s+w*oracle[i],0n));d*=n;
  }
 }
 assert.equal(ampGuess.choices[ampGuess.answer],'100%');
 assert.throws(()=>amp.run({p:'-1',rounds:'2'}));assert.throws(()=>amp.run({p:'0.25',rounds:'-1'}));
});

function qpeOracle(p:number,K:number){
 // Actual generalized two-sector reflection product, with one controlled
 // branch for every Q^k, then direct inverse Fourier sum on target components.
 const a=Math.sqrt(1-p),b=Math.sqrt(p),R=[[2*a*a-1,-2*a*b],[2*a*b,1-2*b*b]];
 let s=[a,b];const branches:number[][]=[];
 for(let k=0;k<K;k++){branches.push(s);s=R.map(r=>r[0]*s[0]+r[1]*s[1]);}
 return Array.from({length:K},(_,y)=>[0,1].reduce((ans,j)=>{
  let re=0,im=0;
  for(let k=0;k<K;k++){const t=-2*Math.PI*k*y/K;re+=branches[k][j]*Math.cos(t)/K;im+=branches[k][j]*Math.sin(t)/K;}
  return ans+re*re+im*im;
 },0));
}
function support(p:number,K:number,y:number){
 // Algebraic-integer argument in audit: rational p has dyadic grid phase
 // iff p is 0, 1/2 or 1. Every bin otherwise has positive ideal probability.
 return p===0?y===0:p===1?y===K/2:p===.5?y===K/4||y===3*K/4:true;
}
test('every counting and AE setting: independent controlled branches, exact support, decoding, tolerance',()=>{
 for(const [lab,isCount] of [[count,true],[ae,false]] as const)for(const v of combinations(lab)){
  const K=2**+v.t,p=isCount?+v.M/16:+v.p,s=lab.run(v).at(-1)!,odds=s.distribution!.p,expected=qpeOracle(p,K);
  let ok=0,mass=0;for(let y=0;y<K;y++){
   const decodedRef=y===0?0:y===K/2?1:y===K/4||y===3*K/4?.5:Math.sin(Math.PI*y/K)**2;
   assert.equal(odds[y]>0,support(p,K,y));
   near(odds[y],expected[y]);near(decoded(y,K),decodedRef);
   assert.equal(odds[y],odds[(K-y)%K]);mass+=odds[y];
   near(+s.distribution!.labels[y].split(' → ')[1],decodedRef*(isCount?16:1),isCount?.00051:.000051);
   if(!isCount&&Math.abs(decodedRef-p)<=+v.eps)ok+=expected[y];
  }near(mass,1);assert.equal(+row(s,'Controlled Grover applications'),K-1);
  if(!isCount)near(+row(s,'Chance within tolerance'),ok,1e-6);
 }
 assert.equal(countGuess.choices[countGuess.answer],'4');assert.equal(aeGuess.choices[aeGuess.answer],'2 and 6');
 assert.throws(()=>count.run({M:'17',t:'3'}));assert.throws(()=>ae.run({p:'0.5',t:'3',eps:'-1'}));
});

test('shared phase and Grover helpers preserve genuine near-half support and exact special values',()=>{
 for(const K of [8,16,32,64]){
  for(const p of [.5-2**-54,.5+2**-53,1-2**-53,1e-30]){const a=estimateOdds(p,K);assert.ok(a.every(z=>z>0));near(a.reduce((x,y)=>x+y,0),1);}
  assert.equal(decoded(0,K),0);assert.equal(decoded(K/2,K),1);assert.equal(decoded(K/4,K),.5);assert.equal(decoded(3*K/4,K),.5);assert.equal(decoded(K,K),0);
 }
 for(let j=0;j<12;j++){
  assert.equal(groverChance(0,j),0);assert.equal(groverChance(1,j),1);assert.equal(groverChance(.5,j),.5);
  assert.equal(groverChance(.25,j),j%3===1?1:.25);assert.equal(groverChance(.75,j),j%3===1?0:.75);
 }
 assert.throws(()=>estimateOdds(-1,8));assert.throws(()=>estimateOdds(.5,7));assert.throws(()=>groverChance(.5,-1));
});

test('minimum threshold exact prefix support, independent rational matrix with strict comparisons',()=>{
 const vals=[9,4,6,1,8,3,1,7],N=8,diff=Array.from({length:N},(_,i)=>Array.from({length:N},(_,j)=>i===j?-6n:2n));
 for(const v of combinations(min)){
  const i=+v.i,marked=vals.map((x,k)=>x<vals[i]?k:-1).filter(k=>k>=0),steps=min.run(v);
  assert.equal(row(steps[0],'Marked indices'),marked.join(', ')||'none');assert.equal(+row(steps[0],'Current threshold'),vals[i]);
  let x=Array<bigint>(N).fill(1n),d=1n;
  for(let j=0;j<steps.length;j++){
   if(j%2===1)x=x.map((z,k)=>vals[k]<vals[i]?-z:z);
   else if(j>0){x=diff.map(r=>r.reduce((s,w,k)=>s+w*x[k],0n));d*=8n;}
   const s=steps[j].state!;for(let k=0;k<N;k++){assert.equal(abs2(s[k])===0,x[k]===0n);near(s[k].re,Number(x[k])/Number(d)/Math.sqrt(8));}
   near(norm2(s),1);
  }
 }
 assert.equal(minGuess.choices[minGuess.answer],'3, 6');assert.throws(()=>min.run({i:'8',j:'1'}));assert.throws(()=>min.run({i:'3',j:'-1'}));
});
