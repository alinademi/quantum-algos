import test from 'node:test';
import assert from 'node:assert/strict';
import { mathLab, guess } from './oracle-separations.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';
const out=(v:Record<string,string>)=>Object.fromEntries(runMathLab(mathLab,v).map(r=>[r.label,r.value]));
const close=(a:number,b:number,tol=1e-9)=>assert.ok(Math.abs(a-b)<=tol,a+' != '+b);
function all():Record<string,string>[] {
  let cases:Record<string,string>[]=[{}];
  for(const c of mathLab.controls)cases=cases.flatMap(v=>c.options!.map(o=>({...v,[c.key]:o.value})));
  return cases;
}
test('rank recurrence and independent combination count',()=>{const C=(n:number,k:number)=>{let a=1;for(let i=1;i<=k;i++)a*=Math.max(0,n-i+1)/i;return a;};for(const v of all()){const n=+v.n,m=+v.m,N=2**n,d=n-1,r=out(v);let p=Array(d+1).fill(0);p[0]=1;for(let j=0;j<m;j++){const q=Array(d+1).fill(0);for(let i=0;i<=d;i++){q[i]+=p[i]*2**(i-d);if(i<d)q[i+1]+=p[i]*(1-2**(i-d));}p=q;}close(+r['Full rank probability'],p[d]);close(+r['Collision probability'],1-C(N/2,m)*2**m/C(N,m));}assert.equal(guess.choices[guess.answer],'7');});
test('rejects settings outside the listed options',()=>{
  for(const c of mathLab.controls)assert.throws(()=>runMathLab(mathLab,{...defaults(mathLab),[c.key]:'invalid'}),InputError);
});
