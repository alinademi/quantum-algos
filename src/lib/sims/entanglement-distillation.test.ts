import test from 'node:test';
import assert from 'node:assert/strict';
import { mathLab, guess } from './entanglement-distillation.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';
const out=(v:Record<string,string>)=>Object.fromEntries(runMathLab(mathLab,v).map(r=>[r.label,r.value]));
const close=(a:number,b:number,tol=1e-9)=>assert.ok(Math.abs(a-b)<=tol,a+' != '+b);
const num=(v:string)=>Number(v);
function all():Record<string,string>[] {
  let cases:Record<string,string>[]=[{}];
  for(const c of mathLab.controls)cases=cases.flatMap(v=>c.options!.map(o=>({...v,[c.key]:o.value})));
  return cases;
}
test('enumerate every independent Bell-error pair',()=>{
  for(const v of all()){
    const f=+v.f,weights=[f,...Array(3).fill((1-f)/3)],r=out(v);let pass=0,good=0;
    for(let a=0;a<4;a++)for(let b=0;b<4;b++){
      const prob=weights[a]*weights[b];
      if((a&1)===(b&1)){pass+=prob;if((a&1)===0&&((a>>1)^(b>>1))===0)good+=prob;}
    }
    close(+r['Pass probability'],pass);close(+r['Kept Bell fidelity'],good/pass);close(+r['Expected kept pairs per input pair'],pass/2);
    assert.ok(pass>0&&pass<=1+1e-12);assert.equal(r['Fidelity improves?'],good/pass>f+1e-12?'Yes':'No');
  }
  assert.equal(guess.choices[guess.answer],'Yes');
});
test('rejects settings outside the listed options',()=>{
  for(const c of mathLab.controls)assert.throws(()=>runMathLab(mathLab,{...defaults(mathLab),[c.key]:'invalid'}),InputError);
});
