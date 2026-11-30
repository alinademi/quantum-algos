import test from 'node:test';
import assert from 'node:assert/strict';
import { mathLab, guess } from './entropy-family.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';
const out=(v:Record<string,string>)=>Object.fromEntries(runMathLab(mathLab,v).map(r=>[r.label,r.value]));
const close=(a:number,b:number,tol=1e-9)=>assert.ok(Math.abs(a-b)<=tol,a+' != '+b);
const num=(v:string)=>Number(v);
function all():Record<string,string>[] {
  let cases:Record<string,string>[]=[{}];
  for(const c of mathLab.controls)cases=cases.flatMap(v=>c.options!.map(o=>({...v,[c.key]:o.value})));
  return cases;
}
test('entropy from the four Bell basis probabilities, including endpoints',()=>{
  for(const v of all()){
    const p=+v.p,r=out(v),lambda=[p+(1-p)/4,(1-p)/4,(1-p)/4,(1-p)/4];
    let s=0,d=0,rev=0;for(const x of lambda){if(x>0){s+=x*Math.log(1/x)/Math.LN2;d+=x*Math.log2(x/.25);rev+=.25*Math.log2(.25/x);}else rev=Infinity;}
    close(+r['S(AB)'],s);close(+r['S(A|B)'],s-1);close(+r['I(A:B)'],2-s);close(+r['D(ρ ‖ I/4)'],d);
    if(p===1)assert.equal(r['D(I/4 ‖ ρ)'],'∞');else close(+r['D(I/4 ‖ ρ)'],rev);
    assert.ok(+r['I(A:B)']>=0);
  }
  assert.equal(guess.choices[guess.answer],'−1 bit');
});
test('rejects settings outside the listed options',()=>{
  for(const c of mathLab.controls)assert.throws(()=>runMathLab(mathLab,{...defaults(mathLab),[c.key]:'invalid'}),InputError);
});
