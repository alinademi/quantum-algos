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

test('equal marginals do not imply independent recurrence; perfect input needs no purification',()=>{
  // Given F=3/4, use integer Bell-label weights 9,1,1,1 out of 12.
  // Each independent draw has 12 outcomes; a correlated pair shares one draw.
  const labels=[0,0,0,0,0,0,0,0,0,1,2,3];
  const counts=(pairs:number[][])=>{
    let pass=0,good=0;
    for(const [source,target] of pairs){
      // b is the low bit, a the high bit. Target bit parity must vanish.
      if(((source^target)&1)!==0)continue;
      pass++;
      // The source bit is unchanged; its phase is the XOR of input phases.
      if((source&1)===0&&((source^target)>>1)===0)good++;
    }
    return {pass,good};
  };
  const independent=counts(labels.flatMap(source=>labels.map(target=>[source,target])));
  const correlated=counts(labels.map(label=>[label,label]));
  assert.deepEqual(independent,{pass:104,good:82});
  assert.deepEqual(correlated,{pass:12,good:10});
  const r=out({f:'0.75'});
  close(+r['Pass probability'],13/18);
  close(+r['Kept Bell fidelity'],41/52);
  close(correlated.pass/12,1);
  close(correlated.good/correlated.pass,5/6);
  assert.notEqual(+r['Pass probability'],correlated.pass/12);
  const perfect=out({f:'1'});
  assert.equal(+perfect['Pass probability'],1);
  assert.equal(+perfect['Kept Bell fidelity'],1);
  assert.equal(perfect['Fidelity improves?'],'No');
  // A needless round would halve the yield; an already perfect input needs zero rounds.
  assert.equal(+perfect['Expected kept pairs per input pair'],.5);
});
