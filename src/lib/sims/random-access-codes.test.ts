import test from 'node:test';
import assert from 'node:assert/strict';
import { mathLab, guess } from './random-access-codes.ts';
import { fromBloch, inner, plus, minus, ket0, ket1, c, scale, abs2, tensor, type State } from '../quantum.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';
const out=(v:Record<string,string>)=>Object.fromEntries(runMathLab(mathLab,v).map(r=>[r.label,r.value]));
const close=(a:number,b:number,tol=1e-9)=>assert.ok(Math.abs(a-b)<=tol,a+' != '+b);
const num=(v:string)=>Number(v);
function all():Record<string,string>[] {
  let cases:Record<string,string>[]=[{}];
  for(const c of mathLab.controls)cases=cases.flatMap(v=>c.options!.map(o=>({...v,[c.key]:o.value})));
  return cases;
}
test('construct four real pure qubits and evaluate projective measurement probabilities',()=>{
 for(const v of all()){
  const a=+v.ab[0],b=+v.ab[1],theta=(b===0?1:3)*Math.PI/8,psi=[Math.cos(theta),(a===0?1:-1)*Math.sin(theta)];
  const p0=v.ask==='a'?((psi[0]+psi[1])/Math.SQRT2)**2:psi[0]**2,r=out(v);
  close(psi.reduce((s,x)=>s+x*x,0),1);
  r["Encoded Bloch vector (x,y,z)"].split(", ").map(Number).forEach((x,i)=>close(x,[2*psi[0]*psi[1],0,psi[0]**2-psi[1]**2][i]));close(+r['Probability of guessed bit 0'],p0);close(+r['Quantum correct probability'],(v.ask==='a'?a:b)===0?p0:1-p0);
  close(+r['Classical correct probability (stores a)'],v.ask==='a'?1:.5);
 }
 assert.equal(guess.choices[guess.answer],'Yes');
});
test('rejects settings outside the listed options',()=>{
  for(const c of mathLab.controls)assert.throws(()=>runMathLab(mathLab,{...defaults(mathLab),[c.key]:'invalid'}),InputError);
});

test('exhaustive deterministic classical encoders and decoders give uniform optimum 3/4',()=>{
 let best=0;
 for(let enc=0;enc<16;enc++)for(let dec=0;dec<16;dec++){
   let right=0;
   for(let x=0;x<4;x++)for(let j=0;j<2;j++){
     const m=(enc>>x)&1,y=(dec>>(2*m+j))&1;
     if(y===((x>>(1-j))&1))right++;
   }
   best=Math.max(best,right/8);
 }
 assert.equal(best,.75);
 for(const v of all())close(+out(v)['Optimal unassisted classical uniform average'],best);
});

test('3-to-1 code: Bloch vectors (±1,±1,±1)/√3 read by X, Y or Z give (1+1/√3)/2; classical 3-to-1 optimum is 3/4',()=>{
 const r3=1/Math.sqrt(3),yp:State=[scale(c(1),Math.SQRT1_2),c(0,Math.SQRT1_2)],ym:State=[scale(c(1),Math.SQRT1_2),c(0,-Math.SQRT1_2)];
 const eig=[[plus(),minus()],[yp,ym],[ket0(),ket1()]];// +1 and -1 eigenkets of X, Y, Z
 let worst=1;
 for(let x=0;x<8;x++){
  const s=[1-2*((x>>2)&1),1-2*((x>>1)&1),1-2*(x&1)].map(v=>v*r3);
  const psi=fromBloch(Math.acos(s[2]),Math.atan2(s[1],s[0]));
  for(let j=0;j<3;j++){const bit=(x>>(2-j))&1;worst=Math.min(worst,abs2(inner(eig[j][bit],psi)));}
 }
 close(worst,(1+r3)/2);
 let best=0;// one message bit; a decoder map for each index: 4 maps from {0,1} to {0,1}
 for(let enc=0;enc<256;enc++)for(let dec=0;dec<64;dec++){
  let right=0;
  for(let x=0;x<8;x++)for(let j=0;j<3;j++){const m=(enc>>x)&1,f=(dec>>(2*j))&3,y=(f>>m)&1;if(y===((x>>(2-j))&1))right++;}
  best=Math.max(best,right/24);
 }
 assert.equal(best,.75);
});

test('classical benchmark and Guess identify the unassisted resource model',()=>{
  assert.match(guess.question,/without pre-shared entanglement/i);
  assert.match(guess.why,/unassisted/i);
  assert.ok(runMathLab(mathLab,defaults(mathLab)).some(r=>r.label==='Optimal unassisted classical uniform average'));
});

test('one classical bit with a shared Bell pair achieves the qubit RAC probability for every input and index',()=>{
 const bell:State=[c(Math.SQRT1_2),c(0),c(0),c(Math.SQRT1_2)];
 const eigen=(theta:number):State[]=>[[c(Math.cos(theta)),c(Math.sin(theta))],[c(-Math.sin(theta)),c(Math.cos(theta))]];
 const A=[[ket0(),ket1()],[plus(),minus()]];
 const B=[eigen(Math.PI/8),eigen(-Math.PI/8)];
 let cases=0;
 for(const settings of all()){
  const a=+settings.ab[0],b=+settings.ab[1],j=settings.ask==='a'?0:1,x=a^b;
  let total=0,correct=0;
  for(let u=0;u<2;u++)for(let v=0;v<2;v++){
   const p=abs2(inner(tensor(A[x][u],B[j][v]),bell));
   assert.ok(p>=0&&p<=1);
   total+=p;
   const message=a^u,decoded=message^v;
   if(decoded===(j===0?a:b))correct+=p;
  }
  close(total,1);
  close(correct,Math.cos(Math.PI/8)**2);
  const r=out(settings);
  close(correct,+r['Quantum correct probability']);
  close(+r['Optimal unassisted classical uniform average'],.75);
  assert.ok(correct>+r['Optimal unassisted classical uniform average']);
  cases++;
 }
 assert.equal(cases,8);
});
