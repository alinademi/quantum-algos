import test from 'node:test';
import assert from 'node:assert/strict';
import * as q from '../quantum.ts';
import {close,value} from './gate-lab-checks.ts';
import {graph} from './algorithm-walks.ts';
import {lab as spatial} from './spatial-search.ts';
import {lab as drift} from './qdrift.ts';
import {lab as learning} from './hamiltonian-learning.ts';
import {lab as order} from './order-finding.ts';
import {lab as nand} from './nand-tree.ts';

// Fixtures from independently diagonalizing the full 2^d by 2^d Hamiltonian
// in NumPy: H[i,j] = -gamma * (popcount(i XOR j)==1) - (i==j==0).
// Entries are per-vertex probabilities, indexed by Hamming weight, not shell totals.
test('Hypercube search uses the full graph spectrum and reference coupling',()=>{
 const cases=[
  [8,.3020833333333333,[.804685784884013,.015958947744894474,.020106078829433795,.08711913539300276]],
  [16,.2682291666666667,[.8081538801050847,.020410871658987757,.0034182869102567658,.016508921220119207,.023657226916948684]],
  [32,.23098958333333333,[.8253135299219084,.01852245269482296,.0008516115740507776,.003307207689554753,.006366724534291052,.008652391296465193]]
 ] as const;
 for(const [n,g,expected] of cases){
  const v={graph:'Hypercube',cubeN:String(n),gamma:'1',time:'Reference time'};
  const s=spatial.run(v)[0];
  close(value(s,'Hopping rate'),g,1e-6);close(value(s,'Time'),2*Math.sqrt(n),.00005);
  s.distribution!.p.forEach((p,i)=>close(p,expected[i.toString(2).split('1').length-1]));
  const a=graph(n,'Hypercube');
  a.forEach((r,i)=>r.forEach((x,j)=>assert.equal(x.re,Number(Array.from({length:Math.log2(n)},(_,b)=>((i>>b)&1)!==((j>>b)&1)).filter(Boolean).length===1))));
  spatial.run({...v,time:'0'})[0].distribution!.p.forEach(p=>close(p,1/n));
 }
 const ring=spatial.run({graph:'Cycle',n:'12',gamma:'1',time:'Reference time'})[0];
 close(value(ring,'Hopping rate'),1);assert.ok(ring.distribution!.p[0]>.57);
});

// Explicit Pauli strings on the target and spectators, and every length-two
// random circuit, without the simulator's reduced-density channel iteration.
test('qDRIFT preserves the example sector when distinct Pauli terms are added',()=>{
 for(const pieces of [1,2,4])for(const a of [-1,.5,2])for(const b of [-1,1]){
  const lambda=Math.abs(a)+Math.abs(b),n=2,t=.5,dt=lambda*t/n;
  const terms=[q.X,q.Z].flatMap((axis,f)=>Array.from({length:pieces},(_,j)=>{
   let P=axis;
   for(let k=0;k<Math.log2(pieces);k++)P=q.kron(P,j&(1<<k)?q.Z:q.I);
   const weight=(f?b:a)/pieces;
   return {p:Math.abs(weight)/lambda,U:P.map((r,i)=>r.map((z,j)=>q.add(q.c(i===j?Math.cos(dt):0),q.mul(q.c(0,-Math.sign(weight)*Math.sin(dt)),z))))};
  }));
  const initial=q.basis(1+Math.log2(pieces),0);let p1=0;
  for(const u of terms)for(const w of terms){
   const p=q.probs(q.matVec(w.U,q.matVec(u.U,initial)));
   p1+=u.p*w.p*p.slice(pieces).reduce((s,x)=>s+x,0);
   close(p.reduce((s,x,i)=>s+(i%pieces?x:0),0),0);
  }
  const step=drift.run({a:String(a),b:String(b),terms:String(pieces),n:String(n),t:String(t)}).at(-1)!;
  close(step.distribution!.p[1],p1);assert.equal(value(step,'Hamiltonian Pauli terms'),2*pieces);
  close(value(step,'Per X term probability'),Math.abs(a)/(lambda*pieces),1e-6);
  close(value(step,'Random exponentials per sequence'),n);
 }
});

test('Multi-time Ramsey removes aliases and halves ideal phase-limited frequency resolution',()=>{
 for(const omega of [1,2,3,5])for(const t of [.5,1,2,3,4,8]){
  const step=learning.run({omega:String(omega),t:String(t),axis:'Y'})[0];
  const s=q.matVec(q.RZ(omega*t),q.plus());
  const x=q.inner(s,q.matVec(q.X,s)).re,y=q.inner(s,q.matVec(q.Y,s)).re;
  close(value(step,'Ideal X mean'),x,1e-6);close(value(step,'Ideal Y mean'),y,1e-6);
  close(step.distribution!.p[0],(1+y)/2);
  close(value(step,'Unwrapped frequency (from ideal means)'),omega);
  const durations=step.rows!.find(r=>r.label==='Multi-time probe durations')!.value.split(', ').map(Number);
  assert.equal(durations[0],.5);assert.equal(durations.at(-1),t);
  close(value(step,'Total wait for one X and one Y probe per duration'),2*durations.reduce((s,x)=>s+x,0));
  close(value(step,'Frequency resolution scale for 0.1 rad final phase error'),.1/t,1e-6);
  if(t===8)assert.ok(Math.abs(value(step,'Principal frequency (from ideal means)')-omega)>.5);
 }
});

test('Eight-bit order sampling agrees with Fourier transform of modular exponentiation',()=>{
 const N=35,a=2,M=256;
 const s=order.run({N:String(N),a:String(a),t:'8'}).at(-1)!;
 const residues=Array.from({length:M},(_,k)=>Number(BigInt(a)**BigInt(k)%BigInt(N)));
 s.distribution!.p.forEach((p,y)=>{
  const lanes=Array.from({length:N},()=>q.c(0));
  residues.forEach((r,k)=>lanes[r]=q.add(lanes[r],q.scale(q.expi(-2*Math.PI*k*y/M),1/M)));
  close(p,lanes.reduce((s,z)=>s+q.abs2(z),0));
 });
 const bins=s.rows!.filter(r=>r.label.startsWith('Outcome ')).map(r=>Number(r.label.split(' ')[1].split('/')[0]));
 assert.equal(bins.length,6);assert.equal(new Set(bins).size,6);
 const threshold=[...s.distribution!.p].sort((a,b)=>b-a)[5];for(const y of bins)assert.ok(s.distribution!.p[y]>=threshold-1e-12);
 close(value(s,'Ideal probability that a convergent has benchmark order'),.29234331267194774,1e-6);
});

test('Every offered NAND energy distinguishes the root on all offered trees',()=>{
 for(const d of nand.controls[0].options)for(const pattern of nand.controls[1].options)for(const energy of nand.controls[2].options){
  const steps=nand.run({d:d.value,pattern:pattern.value,energy:energy.value}),s=steps.at(-1)!;
  assert.equal(Number(value(s,'Ideal line transmission probability')>.5),value(s,'Parent bits'),JSON.stringify({d,pattern,energy}));
 }
});

test('qDRIFT shows a replayable sampled trajectory distinct from its ensemble',()=>{
 const v={a:'-1',b:'2',terms:'4',n:'16',t:'0.5',seed:'17'};
 const [one,avg]=drift.run(v);
 const seq=one.rows!.find(r=>r.label==='Sequence (in applied order)')!.value.split(' → ');
 assert.equal(seq.length,16);
 const random=q.rng(17);
 let state=q.ket0();
 for(const term of seq){
  const axis=random()<1/3?'−X':'Z',j=Math.floor(random()*4);
  assert.equal(term,axis+j.toString(2).padStart(2,'0').replace(/0/g,'I').replace(/1/g,'Z'));
  state=q.matVec(axis==='−X'?q.RX(-2*1.5/16):q.RZ(2*1.5/16),state);
 }
 state.forEach((z,i)=>{close(z.re,one.state![i].re);close(z.im,one.state![i].im);});
 assert.equal(avg.title,'Average random circuit outcomes');
 assert.deepEqual(drift.run(v),drift.run(v));
 assert.notEqual(drift.run({...v,seed:'42'})[0].rows![0].value,one.rows![0].value);
 assert.deepEqual(drift.run({...v,seed:'42'})[1],avg);
});

test('qDRIFT seed choices show both terms in the default one-exponential model',()=>{
 const seeds=drift.controls.find(c=>c.key==='seed')!.options.map(o=>o.value);
 const terms=seeds.map(seed=>drift.run({a:'1',b:'1',terms:'1',n:'1',t:'1',seed})[0].rows!.find(r=>r.label==='Sequence (in applied order)')!.value);
 assert.ok(terms.includes('X')&&terms.includes('Z'));
 assert.ok(q.rng(7)()<0.5);
});
