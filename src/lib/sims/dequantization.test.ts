import test from 'node:test';
import assert from 'node:assert/strict';
import { mathLab, guess } from './dequantization.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';
const out=(v:Record<string,string>)=>Object.fromEntries(runMathLab(mathLab,v).map(r=>[r.label,r.value]));
const close=(a:number,b:number,tol=1e-9)=>assert.ok(Math.abs(a-b)<=tol,a+' != '+b);
function all():Record<string,string>[] {
  let cases:Record<string,string>[]=[{}];
  for(const c of mathLab.controls)cases=cases.flatMap(v=>c.options!.map(o=>({...v,[c.key]:o.value})));
  return cases;
}
test('sample probabilities from explicit matrix',()=>{for(const v of all()){const a=[...v.u].map(i=>[...v.v].map(j=>+i*+j)),weights=a.map(row=>row.reduce((s,x)=>s+x*x,0)),norm=weights.reduce((s,x)=>s+x,0),r=out(v);for(let i=0;i<3;i++)close(+r['Row '+i+' probability'],weights[i]/norm);close(+r['Entry (2,1) probability'],a[2][1]**2/norm);const maxima=weights.map((w,i)=>w===Math.max(...weights)?i:-1).filter(i=>i>=0);assert.equal(r['Most likely row'],maxima.length>1?'Tie':String(maxima[0]));}assert.equal(guess.choices[guess.answer],'9/14');});
test('rejects settings outside the listed options',()=>{
  for(const c of mathLab.controls)assert.throws(()=>runMathLab(mathLab,{...defaults(mathLab),[c.key]:'invalid'}),InputError);
});

test('Given the nine legal rank-one menus, zero rows and columns never receive mass',()=>{
  for(const v of all()){
    // Enumerate the weights of all explicit entries independently of row factorization.
    const weights=[...v.u].map(i=>[...v.v].map(j=>(+i*+j)**2));
    const total=weights.flat().reduce((a,b)=>a+b,0);
    assert.ok(total>0);
    const rowMass=weights.map(row=>row.reduce((a,b)=>a+b,0));
    const joint=weights.map(row=>row.map(w=>w/total));
    const r=out(v);
    close(joint.flat().reduce((a,b)=>a+b,0),1);
    close(rowMass.reduce((a,b)=>a+b/total,0),1);
    for(let i=0;i<rowMass.length;i++){
      close(+r['Row '+i+' probability'],rowMass[i]/total);
      if(rowMass[i]===0){
        assert.ok(joint[i].every(p=>p===0));
        continue; // No conditional probability distribution is defined on this row.
      }
      const conditional=weights[i].map(w=>w/rowMass[i]);
      close(conditional.reduce((a,b)=>a+b,0),1);
      for(let j=0;j<conditional.length;j++)close(rowMass[i]/total*conditional[j],joint[i][j]);
    }
    close(+r['Entry (2,1) probability'],joint[2][1]);
  }
});

test('Given finite complex weights, a zero row has zero joint mass but no conditional distribution',()=>{
  // A = [[0,0], [1+i,2], [0,-3i]]. Square real and imaginary parts explicitly.
  const matrix=[[[0,0],[0,0]],[[1,1],[2,0]],[[0,0],[0,-3]]];
  const weights=matrix.map(row=>row.map(([a,b])=>a*a+b*b));
  assert.deepEqual(weights,[[0,0],[2,4],[0,9]]);
  const rows=weights.map(row=>row.reduce((s,x)=>s+x,0)),total=rows.reduce((s,x)=>s+x,0);
  assert.equal(total,15);assert.deepEqual(rows.map(w=>w/total),[0,2/5,3/5]);
  const conditional=weights.map((row,i)=>rows[i]===0?undefined:row.map(w=>w/rows[i]));
  assert.deepEqual(conditional,[undefined,[1/3,2/3],[0,1]]);
  const joint=weights.map(row=>row.map(w=>w/total));
  assert.deepEqual(joint,[[0,0],[2/15,4/15],[0,9/15]]);
  close(joint.flat().reduce((a,b)=>a+b,0),1);
  for(let i=1;i<3;i++)for(let j=0;j<2;j++)close(rows[i]/total*conditional[i]![j],joint[i][j]);
  const zeros=[0,0,0];
  assert.equal(zeros.reduce((s,x)=>s+x*x,0),0);
  assert.ok(Number.isNaN(0/0)); // No probability can be normalized from an all-zero vector or matrix.
});
