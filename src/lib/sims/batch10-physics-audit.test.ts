import { test } from 'node:test';
import assert from 'node:assert/strict';
import { lab as femoco, guess as femocoGuess, throughput } from './femoco.ts';
import { lab as spin, guess as spinGuess } from './condensed-matter.ts';
import { lab as gauge, guess as gaugeGuess } from './lattice-gauge.ts';
import { lab as gibbs, guess as gibbsGuess,thermalWalk } from './gibbs-sampling.ts';
import { probs, type State } from '../quantum.ts';
const close=(a:number,b:number,tol=1e-12)=>assert.ok(Math.abs(a-b)<=tol*Math.max(1,Math.abs(b)),`${a} != ${b}`);
const val=(s:ReturnType<typeof femoco.run>[number],k:string)=>Number(s.rows!.find(r=>r.label===k)!.value);
const all=(lab:typeof femoco)=>lab.controls.reduce<Record<string,string>[]>((acc,c)=>acc.flatMap(v=>c.options.map(o=>({...v,[c.key]:o.value}))),[{}]);
const checkState=(s:State,expected:number[][])=>{
 assert.equal(s.length,expected.length);
 s.forEach((z,i)=>{close(z.re,expected[i][0]);close(z.im,expected[i][1]);if(expected[i][0]===0&&expected[i][1]===0){assert.equal(z.re,0);assert.equal(z.im,0);}});
 close(probs(s).reduce((a,b)=>a+b,0),1);
};
test('FeMoco menu budgets via rational division, unit and exact zero-stock bound',()=>{
 for(const v of all(femoco)){
  const g=BigInt(v.g),r=BigInt(v.rate),s=femoco.run(v)[0];
  const seconds=Number(g/r)+Number(g%r)/Number(r);
  close(throughput(Number(g),Number(r)).seconds,seconds);
  close(throughput(Number(g),Number(r)).days,seconds/(24*60*60));
  close(val(s,'Seconds'),seconds,5e-6);close(val(s,'Days'),seconds/86400,5e-6);
  assert.equal(s.rows![0].value,g===100000000000000n?'T gates':'Toffoli gates');
 }
 assert.equal(femocoGuess.choices[femocoGuess.answer],'100000000000');
 assert.throws(()=>throughput(1,0));assert.throws(()=>femoco.run({g:'1',rate:'1000'}));
});
test('Heisenberg all 20 states via singlet/triplet spectral decomposition, exact support and norm',()=>{
 for(const v of all(spin)){
  const J=+v.J,t=+v.t,trip=-J*t/4,sing=3*J*t/4;
  const a=[(Math.cos(trip)+Math.cos(sing))/2,(Math.sin(trip)+Math.sin(sing))/2],b=[(Math.cos(trip)-Math.cos(sing))/2,(Math.sin(trip)-Math.sin(sing))/2];
  checkState(spin.run(v)[0].state!,[[0,0],a,b,[0,0]]);
 }
 assert.equal(spinGuess.choices[spinGuess.answer],'0%');
 assert.throws(()=>spin.run({J:'NaN',t:'1'}));
});
test('Gauge all eight states via two-eigenstate spectral sum, constraint projectors and exact endpoints',()=>{
 for(const v of all(gauge)){
  const t=+v.time,s=gauge.run(v)[0],target=v.term==='X⊗X⊗X'?7:4;
  const a=t===Math.PI/2?0:Math.cos(t),b=t===0?0:-Math.sin(t),expected=Array.from({length:8},(_,i)=>[i===0?a:0,i===target?b:0]);
  checkState(s.state!,expected);
  const sector=probs(s.state!).reduce((p,q,i)=>{const z0=(i>>2)&1,z1=(i>>1)&1,z2=i&1;return p+(z0===z1&&z1===z2?q:0)},0);
  close(val(s,'Probability in physical sector'),sector,5e-6);
 }
 assert.equal(gaugeGuess.choices[gaugeGuess.answer],'0%');
 assert.throws(()=>gauge.run({term:'bad',time:'0'}));
});
test('Gibbs all 90 settings via matrix power, normalized thermal weights and exact support',()=>{
 for(const v of all(gibbs)){
  const beta=+v.beta,gap=+v.delta,n=+v.steps,out=gibbs.run(v)[0],p=1/(Math.exp(beta*gap)+1);
  const a=Math.exp(-beta*gap)/2,b=.5;
  let M=[[1-a,b],[a,1-b]],P=[[1,0],[0,1]],k=n;
  const multiply=(A:number[][],B:number[][])=>A.map(row=>[0,1].map(j=>row[0]*B[0][j]+row[1]*B[1][j]));
  for(;k;k=Math.floor(k/2)){if(k%2)P=multiply(M,P);M=multiply(M,M);}
  close(thermalWalk(beta,gap,n),P[1][0]);close(out.distribution!.p[1],p);close(out.distribution!.p[0],1-p);
  close(val(out,'Partition function'),1+Math.exp(-beta*gap),5e-6);
  close(val(out,'Mean energy'),gap*p,5e-6);close(val(out,'Purity'),1-2*p*(1-p),5e-6);
  close(val(out,'Total variation distance to Gibbs distribution'),Math.abs(p-P[1][0]),5e-6);
 }
 assert.equal(gibbsGuess.choices[gibbsGuess.answer],'50%');assert.equal(thermalWalk(0,0,0),0);assert.equal(thermalWalk(0,0,1),.5);
 assert.throws(()=>thermalWalk(-1,1,1));assert.throws(()=>thermalWalk(0,1,.5));assert.throws(()=>gibbs.run({beta:'1',delta:'-1',steps:'1'}));
});
