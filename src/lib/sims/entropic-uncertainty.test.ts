import test from 'node:test';
import assert from 'node:assert/strict';
import { mathLab, guess } from './entropic-uncertainty.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';
const out=(v:Record<string,string>)=>Object.fromEntries(runMathLab(mathLab,v).map(r=>[r.label,r.value]));
const close=(a:number,b:number,tol=1e-9)=>assert.ok(Math.abs(a-b)<=tol,a+' != '+b);
const num=(v:string)=>Number(v);
function all():Record<string,string>[] {
  let cases:Record<string,string>[]=[{}];
  for(const c of mathLab.controls)cases=cases.flatMap(v=>c.options!.map(o=>({...v,[c.key]:o.value})));
  return cases;
}
test('probabilities and conditional entropies from pure conditional memory ensembles',()=>{
  for(const v of all()){
    const p=+v.p,r=out(v),h=[p,1-p].filter(x=>x>0).reduce((s,x)=>s-x*Math.log(x)/Math.LN2,0);
    const X=(Math.sqrt(p)**2+Math.sqrt(1-p)**2)/2;
    const hx=-2*X*Math.log2(X);close(+r['H(X)'],hx);close(+r['H(Z)'],h);
    close(+r['S(X|B)'],hx-h);close(+r['S(Z|B)'],h-h);
    close(+r['Sum without memory'],hx+h);close(+r['Sum with memory'],hx-h);close(+r['Bound with memory'],1-h);
    assert.ok(+r['Sum without memory']>=1-1e-9);
  }
  assert.equal(guess.choices[guess.answer],'0 bits');
});
test('rejects settings outside the listed options',()=>{
  for(const c of mathLab.controls)assert.throws(()=>runMathLab(mathLab,{...defaults(mathLab),[c.key]:'invalid'}),InputError);
});
