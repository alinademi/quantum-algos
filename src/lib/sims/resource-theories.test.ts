import test from 'node:test';
import assert from 'node:assert/strict';
import { mathLab, guess } from './resource-theories.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';
const out=(v:Record<string,string>)=>Object.fromEntries(runMathLab(mathLab,v).map(r=>[r.label,r.value]));
const close=(a:number,b:number,tol=1e-9)=>assert.ok(Math.abs(a-b)<=tol,a+' != '+b);
const num=(v:string)=>Number(v);
function all():Record<string,string>[] {
  let cases:Record<string,string>[]=[{}];
  for(const c of mathLab.controls)cases=cases.flatMap(v=>c.options!.map(o=>({...v,[c.key]:o.value})));
  return cases;
}
test('compare independent sorted partial sums and Schmidt entropies',()=>{
 const ent=(p:number)=>[p,1-p].filter(x=>x).reduce((s,x)=>s-x*Math.log2(x),0);
 const major=(a:number[],b:number[])=>a.sort((x,y)=>y-x).every((_,i)=>a.slice(0,i+1).reduce((a,b)=>a+b,0)<=b.sort((x,y)=>y-x).slice(0,i+1).reduce((a,b)=>a+b,0)+1e-12);
 for(const v of all()){
  const p=+v.p,q=+v.q,r=out(v),yes=major([p,1-p],[q,1-q]);
  close(+r['Source entropy of entanglement'],ent(p));close(+r['Target entropy of entanglement'],ent(q));assert.equal(r['Deterministic conversion by LOCC?'],yes?'Yes':'No');assert.equal(r['Reverse deterministic conversion?'],major([q,1-q],[p,1-p])?'Yes':'No');
  if(yes)assert.ok(ent(q)<=ent(p)+1e-12);
 }
 assert.equal(guess.choices[guess.answer],'Yes');
});
test('rejects settings outside the listed options',()=>{
  for(const c of mathLab.controls)assert.throws(()=>runMathLab(mathLab,{...defaults(mathLab),[c.key]:'invalid'}),InputError);
});
test('myth counterexample: higher entropy, yet neither Schmidt vector majorizes the other (Nielsen 1999)',()=>{
 const H=(l:number[])=>-l.reduce((s,x)=>s+x*Math.log2(x),0);
 const partial=(l:number[])=>{let s=0;return [...l].sort((a,b)=>b-a).map(x=>s+=x);};
 const major=(a:number[],b:number[])=>partial(a).every((x,i)=>x<=partial(b)[i]+1e-12);
 const a=[0.4,0.4,0.2],b=[0.5,0.25,0.25];
 assert.ok(H(a)>H(b));close(H(a),1.5219280948873623,1e-9);close(H(b),1.5);
 assert.equal(major(a,b),false);assert.equal(major(b,a),false);
});
