import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { lab as photon } from './boson-sampling.ts';

const ids = 'mc-speedup option-pricing markov-speedup rcs xeb boson-sampling gbs iqp otoc-echoes simon-attacks state-prep qram jones-polynomial complexity-basics speedup-types extended-church-turing limits query-model bqp bqp-vs-np'.split(' ');
test('batch 12: every audited lab starts with a computed prediction', async () => {
 for (const id of ids) {
  const source=readFileSync('src/content/stops/'+id+'.mdx','utf8');
  assert.match(source,/<Lab[^>]*>\s*<Guess \{\.\.\.guess\} \/>/s,id);
  const {guess}=await import('./'+id+'.ts');
  assert.ok(guess && Number.isInteger(guess.answer),id);
 }
});
test('boson sampling: impossible photon occupations are exactly zero at special angles',()=>{
 for(const kind of ['indistinguishable','distinguishable'])for(const theta of ['0','90'])
  assert.deepEqual(photon.run({theta,kind})[0].distribution!.p,[0,1,0]);
 assert.deepEqual(photon.run({theta:'45',kind:'indistinguishable'})[0].distribution!.p,[.5,0,.5]);
 assert.deepEqual(photon.run({theta:'45',kind:'distinguishable'})[0].distribution!.p,[.25,.5,.25]);
});

import { lab as rcs } from './rcs.ts';
import { lab as xeb, guess as xebGuess } from './xeb.ts';
import { lab as mc, guess as mcGuess } from './mc-speedup.ts';
import { lab as option, guess as optionGuess } from './option-pricing.ts';
import { lab as markov, guess as markovGuess } from './markov-speedup.ts';
import { lab as gbs, guess as gbsGuess } from './gbs.ts';
import { lab as iqp, guess as iqpGuess } from './iqp.ts';
import { lab as echo, guess as echoGuess } from './otoc-echoes.ts';
import { lab as prep, treeWeights, guess as prepGuess } from './state-prep.ts';
import { lab as qram, guess as qramGuess } from './qram.ts';
import { bracket, guess as jonesGuess } from './jones-polynomial.ts';
import { abs2, probs } from '../quantum.ts';
const close=(a:number,b:number,t=1e-10)=>assert.ok(Math.abs(a-b)<=t,`${a} != ${b}`);
const value=(step:{rows?:{label:string;value:string}[]},label:string)=>Number(step.rows!.find(r=>r.label===label)!.value);

test('each new Guess answer agrees with a separately calculated exact fixture',()=>{
 for(const [g,expected] of [[mcGuess,'Amplitude estimation'],[optionGuess,'10'],[markovGuess,'0.75'],[xebGuess,'0'],[gbsGuess,'1'],[iqpGuess,'100'],[echoGuess,'1'],[prepGuess,'0.7'],[qramGuess,'1/4'],[jonesGuess,'1']] as const)
  assert.equal(g.choices[g.answer],expected,g.question);
});

test('MC grid means and pricing: independent binomial and finite Fourier sums',()=>{
 const phase=(M:number,p:number,y:number)=>{
  if(p===0||p===1||p===.5)return p===0?+(y===0):p===1?+(y===M/2):+(y===M/4||y===3*M/4)/2;
  const alpha=2*Math.asin(Math.sqrt(p)),sum=(sign:number)=>{
   let re=0,im=0;for(let k=0;k<M;k++){re+=Math.cos(k*(sign*alpha-2*Math.PI*y/M))/M;im+=Math.sin(k*(sign*alpha-2*Math.PI*y/M))/M;}return re*re+im*im;
  };return (sum(1)+sum(-1))/2;
 };
 for(const a of [0,.25,.5,1])for(const b of [0,.5,.75,1])for(const M of [4,8,16,32,64,128,256]){
  const [s,q]=mc.run({a:String(a),b:String(b),m:String(M)}),p=(a+b)/2;
  close(value(s,'Exact mean'),p);close(value(s,'Classical standard error at M samples'),Math.abs(a-b)/Math.sqrt(4*M),5e-7);
  assert.equal(value(q,'Controlled Grover calls'),M-1);
  q.distribution!.p.forEach((x,y)=>{const expect=phase(M,p,y);close(x,expect);if(expect===0)assert.equal(x,0);});
  let bin=1n;const radii=new Map<number,bigint>();for(let k=0;k<=M;k++){const d=Math.abs(a-b)*Math.abs(k/M-.5);radii.set(d,(radii.get(d)??0n)+bin);if(k<M)bin=bin*BigInt(M-k)/BigInt(k+1);}
  let mass=0n;const want=[...radii].sort((x,y)=>x[0]-y[0]).find(([,w])=>{mass+=w;return 100n*mass>=81n*2n**BigInt(M)})![0];
  close(value(s,'Classical 81% error radius'),want,5e-7);
 }
 for(const K of [80,90,100,110,120])for(const M of [4,8,16,32]){
  const [s,q]=option.run({K:String(K),m:String(M)}),p=(Math.max(80-K,0)+Math.max(120-K,0))/2;close(value(s,'Exact model value'),p);
  q.distribution!.p.forEach((x,y)=>{const expect=phase(M,p/40,y);close(x,expect);if(expect===0)assert.equal(x,0);});
 }
});

test('Markov gap and classical decay agree with repeated transition-matrix multiplication',()=>{
 for(const p of [.01,.05,.1,.25,.5])for(const t of [0,1,5,10,50]){
  let a=1,b=0;for(let j=0;j<t;j++)[a,b]=[(1-p)*a+p*b,p*a+(1-p)*b];
  const [s,w]=markov.run({p:String(p),t:String(t)});
  close(s.distribution!.p[0],a);close(s.distribution!.p[1],b);
  close(Math.cos(value(w,'Phase gap')/2),1-2*p,4e-6);
 }
});

test('RCS exact-zero support: independent cyclotomic fixture for every gate snapshot',()=>{
 // Independently generated in Z[z]/(z^16+1) using integer polynomial
 // arithmetic, BigInt LCG and explicit RX/RY/RZ numerator matrices. Each
 // hexadecimal bit j denotes an exactly zero amplitude at index j.
 const masks:Record<string,string[]> = {
 "1,1": [
  "fffe",
  "fefe",
  "eeee",
  "aaaa",
  "aaaa",
  "aaaa",
  "6666"
 ],
 "1,2": [
  "fffe",
  "fefe",
  "eeee",
  "aaaa",
  "aaaa",
  "aaaa",
  "6666",
  "6666",
  "6666",
  "6666",
  "0000",
  "0000"
 ],
 "1,3": [
  "fffe",
  "fefe",
  "eeee",
  "aaaa",
  "aaaa",
  "aaaa",
  "6666",
  "6666",
  "6666",
  "6666",
  "0000",
  "0000",
  "0000",
  "0000",
  "0000",
  "0000",
  "0000",
  "0000"
 ],
 "1,4": [
  "fffe",
  "fefe",
  "eeee",
  "aaaa",
  "aaaa",
  "aaaa",
  "6666",
  "6666",
  "6666",
  "6666",
  "0000",
  "0000",
  "0000",
  "0000",
  "0000",
  "0000",
  "0000",
  "0000",
  "0000",
  "0000",
  "0000",
  "0000",
  "0000"
 ],
 "2,1": [
  "fffe",
  "fffe",
  "fffe",
  "fffa",
  "fffa",
  "fffa",
  "fff6"
 ],
 "2,2": [
  "fffe",
  "fffe",
  "fffe",
  "fffa",
  "fffa",
  "fffa",
  "fff6",
  "f6f6",
  "f6f6",
  "f0f0",
  "f2f2",
  "f2f2"
 ],
 "2,3": [
  "fffe",
  "fffe",
  "fffe",
  "fffa",
  "fffa",
  "fffa",
  "fff6",
  "f6f6",
  "f6f6",
  "f0f0",
  "f2f2",
  "f2f2",
  "f2f2",
  "2222",
  "0000",
  "0000",
  "0000",
  "0000"
 ],
 "2,4": [
  "fffe",
  "fffe",
  "fffe",
  "fffa",
  "fffa",
  "fffa",
  "fff6",
  "f6f6",
  "f6f6",
  "f0f0",
  "f2f2",
  "f2f2",
  "f2f2",
  "2222",
  "0000",
  "0000",
  "0000",
  "0000",
  "0000",
  "0000",
  "0000",
  "0000",
  "0000"
 ],
 "3,1": [
  "fffe",
  "fefe",
  "efef",
  "afaf",
  "afaf",
  "faaf",
  "f66f"
 ],
 "3,2": [
  "fffe",
  "fefe",
  "efef",
  "afaf",
  "afaf",
  "faaf",
  "f66f",
  "6ff6",
  "6666",
  "6666",
  "0000",
  "0000"
 ],
 "3,3": [
  "fffe",
  "fefe",
  "efef",
  "afaf",
  "afaf",
  "faaf",
  "f66f",
  "6ff6",
  "6666",
  "6666",
  "0000",
  "0000",
  "0000",
  "0000",
  "0000",
  "0000",
  "0000",
  "0000"
 ],
 "3,4": [
  "fffe",
  "fefe",
  "efef",
  "afaf",
  "afaf",
  "faaf",
  "f66f",
  "6ff6",
  "6666",
  "6666",
  "0000",
  "0000",
  "0000",
  "0000",
  "0000",
  "0000",
  "0000",
  "0000",
  "0000",
  "0000",
  "0000",
  "0000",
  "0000"
 ],
 "4,1": [
  "fffe",
  "fffe",
  "fffe",
  "fffa",
  "fffa",
  "fffa",
  "fff6"
 ],
 "4,2": [
  "fffe",
  "fffe",
  "fffe",
  "fffa",
  "fffa",
  "fffa",
  "fff6",
  "f6f6",
  "6666",
  "0000",
  "0000",
  "0000"
 ],
 "4,3": [
  "fffe",
  "fffe",
  "fffe",
  "fffa",
  "fffa",
  "fffa",
  "fff6",
  "f6f6",
  "6666",
  "0000",
  "0000",
  "0000",
  "00ff",
  "00ff",
  "00ff",
  "00ff",
  "00ff",
  "00ff"
 ],
 "4,4": [
  "fffe",
  "fffe",
  "fffe",
  "fffa",
  "fffa",
  "fffa",
  "fff6",
  "f6f6",
  "6666",
  "0000",
  "0000",
  "0000",
  "00ff",
  "00ff",
  "00ff",
  "00ff",
  "00ff",
  "00ff",
  "0000",
  "0000",
  "0000",
  "0000",
  "0000"
 ],
 "5,1": [
  "fffe",
  "fefe",
  "eeee",
  "aaaa",
  "aaaa",
  "aaaa",
  "6666"
 ],
 "5,2": [
  "fffe",
  "fefe",
  "eeee",
  "aaaa",
  "aaaa",
  "aaaa",
  "6666",
  "6666",
  "6666",
  "6666",
  "0000",
  "0000"
 ],
 "5,3": [
  "fffe",
  "fefe",
  "eeee",
  "aaaa",
  "aaaa",
  "aaaa",
  "6666",
  "6666",
  "6666",
  "6666",
  "0000",
  "0000",
  "0000",
  "0000",
  "0000",
  "0000",
  "0000",
  "0000"
 ],
 "5,4": [
  "fffe",
  "fefe",
  "eeee",
  "aaaa",
  "aaaa",
  "aaaa",
  "6666",
  "6666",
  "6666",
  "6666",
  "0000",
  "0000",
  "0000",
  "0000",
  "0000",
  "0000",
  "0000",
  "0000",
  "0000",
  "0000",
  "0000",
  "0000",
  "0000"
 ]
};
 for(const [key,want] of Object.entries(masks)){
  const [seed,layers]=key.split(','),s=rcs.run({seed,layers});assert.equal(s.length,want.length);
  s.forEach((step,k)=>{
   const mask=step.state!.reduce((m,z,i)=>m|((z.re===0&&z.im===0)?1<<i:0),0);
   assert.equal(mask,parseInt(want[k],16),key+' step '+k);
   close(step.state!.reduce((a,z)=>a+abs2(z),0),1);
  });
 }
});

test('XEB sampling model and score: independent cross moment',()=>{
 for(const seed of [1,2,3,4,5])for(const f of [0,.25,.5,.75,1]){
  const [s,q]=xeb.run({seed:String(seed),f:String(f)}),p=s.distribution!.p;
  // Compare ideal sampler to static support fixtures in preceding test.
  const actual=q.distribution!.p;actual.forEach((x,i)=>close(x,f*p[i]+(1-f)/16));
  const e=16*p.reduce((t,x)=>t+x*x,0)-1;
  close(value(q,'Expected linear XEB'),f*e,6e-6);
  q.estimate!.values.forEach((x,i)=>close(x,16*p[i]-1));
 }
});

test('squeezed vacuum: independent factorial expressions and conditional phase',()=>{
 for(const r of [0,.25,.5,1,1.5,2])for(const phi of [0,90,180]){
  const s=gbs.run({r:String(r),phase:String(phi)})[0],p=s.distribution!.p;
  const fac=(n:number)=>{let f=1;for(let k=2;k<=n;k++)f*=k;return f;};
  const ws=Array.from({length:9},(_,n)=>fac(2*n)/fac(n)**2/4**n*Math.tanh(r)**(2*n)/Math.cosh(r));
  ws.forEach((x,i)=>close(p[i],x));close(p[9],1-ws.reduce((s,x)=>s+x,0));
  close(value(s,'Two-source probability of total count 2'),Math.tanh(r)**2/Math.cosh(r)**2,5e-7);
  if(r===0){assert.deepEqual(p,[1,0,0,0,0,0,0,0,0,0]);assert.match(s.rows!.find(x=>x.label==='Two-source P(1,1) given total 2')!.value,/not defined/);}
  else close(value(s,'Two-source P(1,1) given total 2'),[0,.5,1][phi/90]);
 }
});

test('echo: independently expanded ordered Pauli product, including exact cardinal support',()=>{
 for(const t of [0,.2,Math.PI/8,Math.PI/4,Math.PI/2]){
  const s=echo.run({t:String(t)}).at(-1)!,psi=s.state!;
  close(psi[0].re,Math.cos(4*t));close(psi[0].im,0);close(psi[3].im,Math.sin(4*t));close(psi[3].re,0);
  assert.equal(abs2(psi[1]),0);assert.equal(abs2(psi[2]),0);
  if(t===Math.PI/8)assert.equal(abs2(psi[0]),0);
  if(t===Math.PI/4)assert.deepEqual(psi[0],{re:-1,im:0});
 }
});

test('preparation and lookup: independent leaves and reversible truth table',()=>{
 for(const string of ['0.1,0.2,0.3,0.4','0,0,0.5,0.5','0.25,0.25,0.25,0.25','1,0,0,0','0,1,0,0','0,0,0,1']){
  const p=string.split(',').map(Number),s=prep.run({p:string}).at(-1)!.state!;
  p.forEach((x,i)=>{close(s[i].re,Math.sqrt(x));assert.equal(s[i].im,0);if(x===0)assert.equal(s[i].re,0);});
  const {branches,conditional}=treeWeights(p);
  for(let i=0;i<4;i++){if(branches[i>>1]===0)assert.equal(conditional[i],null);else close(branches[i>>1]*conditional[i]!,p[i]);}
 }
 for(const data of ['0101','1001','0000','1111','0010'])for(const address of ['++','00','01','10','11']){
  const s=qram.run({data,address}),a=probs(s[1].state!),b=probs(s[2].state!);
  for(let j=0;j<4;j++){const w=address==='++'?.25:+(parseInt(address,2)===j);
   for(let k=0;k<2;k++){close(a[2*j+k],k===+data[j]?w:0);close(b[2*j+k],k===0?w:0);}}
 }
});

test('two-strand Jones values agree with independently expanded Laurent polynomials',()=>{
 const powers=[[[0,1]],[[-2,-1],[-10,-1]],[[-4,1],[-12,1],[-16,-1]],[[-6,-1],[-14,-1],[-18,1],[-22,-1]],[[-8,1],[-16,1],[-20,-1],[-24,1],[-28,-1]]];
 for(let n=1;n<=5;n++)for(const d of [0,15,30,45,60,72,90]){
  const phi=d*Math.PI/180,r=bracket(n,phi).jones;
  close(r.re,powers[n-1].reduce((a,[k,c])=>a+c*Math.cos(k*phi),0));
  close(r.im,powers[n-1].reduce((a,[k,c])=>a+c*Math.sin(k*phi),0));
 }
});
