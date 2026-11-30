import test from 'node:test';
import assert from 'node:assert/strict';
import { mathLab, guess } from './random-access-codes.ts';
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
 for(const v of all())close(+out(v)['Optimal classical uniform average'],best);
});
