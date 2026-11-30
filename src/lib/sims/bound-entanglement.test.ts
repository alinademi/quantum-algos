import test from 'node:test';
import assert from 'node:assert/strict';
import { mathLab, guess, boundState } from './bound-entanglement.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';
const out=(v:Record<string,string>)=>Object.fromEntries(runMathLab(mathLab,v).map(r=>[r.label,r.value]));
const close=(a:number,b:number,tol=1e-9)=>assert.ok(Math.abs(a-b)<=tol,a+' != '+b);
const num=(v:string)=>Number(v);
function all():Record<string,string>[] {
  let cases:Record<string,string>[]=[{}];
  for(const c of mathLab.controls)cases=cases.flatMap(v=>c.options!.map(o=>({...v,[c.key]:o.value})));
  return cases;
}
test('trace and purity from ranks, PPT invariance from real product projectors',()=>{
  for(const v of all()){
    const r=out(v),rank=v.state==='upb'?4:9;
    close(+r.Trace,1);close(+r.Purity,1/rank);close(+r['Max partial transpose entry change'],0);
    assert.equal(r['PPT?'],'Yes (unchanged density operator)');assert.equal(r['Distillable Bell pair rate'],'0');
    assert.equal(r['Entangled?'],v.state==='upb'?'Yes (UPB range theorem)':'No (product basis mixture)');
  }
  assert.equal(guess.choices[guess.answer],'No');
});
test('rejects settings outside the listed options',()=>{
  for(const c of mathLab.controls)assert.throws(()=>runMathLab(mathLab,{...defaults(mathLab),[c.key]:'invalid'}),InputError);
});

test('Tiles complement is the normalized positive rank-four projector',()=>{
  const r=boundState('upb'),vectors=[
    [1,-1,0,0,0,0,0,0,0],[0,0,1,0,0,-1,0,0,0],
    [0,0,0,0,0,0,0,1,-1],[0,0,0,1,0,0,-1,0,0],Array(9).fill(1)];
  for(let i=0;i<9;i++)for(let j=0;j<9;j++){
    close(r[i][j],r[j][i]);close(16*r[i].reduce((a,x,k)=>a+x*r[k][j],0),4*r[i][j]);
    close(r[i][j],((i===j?1:0)-vectors.reduce((a,v)=>a+v[i]*v[j]/v.reduce((s,x)=>s+x*x,0),0))/4);
  }
  for(const z of vectors)for(const row of r)close(row.reduce((s,x,i)=>s+x*z[i],0),0);
});
