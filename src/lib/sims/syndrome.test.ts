import test from 'node:test';
import assert from 'node:assert/strict';
import { c, X, Z, RX, apply1, tensor, cnot, norm2, normalize, abs2, inner, type State } from '../quantum.ts';
import { extract, faults, guess, mathLab } from './syndrome.ts';
import { starts, type Start } from './error-correction.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const h=Math.SQRT1_2;
const inputs:Record<Start,State>={
  '0':[c(1),c(0)], '1':[c(0),c(1)], plus:[c(h),c(h)], minus:[c(h),c(-h)], 'plus-i':[c(h),c(0,h)], biased:[c(3/5),c(0,4/5)],
};
function near(a:number,b:number) { assert.ok(Math.abs(a-b)<1e-10,`${a} != ${b}`); }
function same(a:State,b:State) {
  assert.equal(a.length,b.length);
  a.forEach((z,i)=>{near(z.re,b[i].re);near(z.im,b[i].im);});
}
test('all inputs and errors versus actual CNOT circuits and projection on a five-qubit state',()=>{
  for(const start of starts) for(const fault of faults) {
    const input=inputs[start], zeros=[c(1),c(0),c(0),c(0)];
    const encoded=cnot(cnot(tensor(input,zeros),0,1),0,2);
    let damaged=encoded;
    if(fault==='Z1') damaged=apply1(damaged,Z,1);
    else if(fault==='RX90') damaged=apply1(damaged,RX(Math.PI/2),1);
    else if(fault==='X0X1') damaged=apply1(apply1(damaged,X,0),X,1);
    else if(fault!=='none') damaged=apply1(damaged,X,Number(fault[1]));
    let joint=tensor(damaged,zeros);
    for(const [control,target] of [[0,3],[1,3],[1,4],[2,4]]) joint=cnot(joint,control,target);
    const r=extract(start,fault);
    same(r.input,input);same(r.encoded,encoded);same(r.damaged,damaged);same(r.joint,joint);
    for(const state of [r.input,r.encoded,r.damaged,r.joint]) near(norm2(state),1);
    const expected=r.branches.map((_,s)=>joint.filter((_,i)=>(i%4)===s));
    for(const [s,b] of r.branches.entries()){
      const p=norm2(expected[s]);
      near(b.p,p);
      if(p===0){assert.equal(b.data,null);continue;}
      assert.ok(b.data);same(b.data,normalize(expected[s]));near(norm2(b.data),1);
    }
    near(r.branches.reduce((p,b)=>p+b.p,0),1);
    const rows=runMathLab(mathLab,{start,fault});
    for(const [i,b] of r.branches.entries()){
      const bits=i.toString(2).padStart(2,'0');
      assert.equal(rows.find(row=>row.label==='Ideal chance of helpers '+bits)?.value,'≈ '+norm2(expected[i]).toFixed(6));
      const displayed=rows.find(row=>row.label==='Data conditional on helpers '+bits)?.value;
      assert.equal(displayed!==undefined,b.data!==null);
      if(norm2(expected[i])>0){
        const state=normalize(expected[i]);
        for(const [j,z] of state.entries()){
          const label=j.toString(2).padStart(3,'0');
          const term=displayed!.match(new RegExp('\\(([^)]+)\\)\\|'+label+'⟩'));
          const coefficient=term?.[1] ?? '0';
          const parts=coefficient.match(/^(-?\d+(?:\.\d+)?)([+-]\d+(?:\.\d+)?)i$/);
          const real=parts?Number(parts[1]):coefficient.endsWith('i')?0:Number(coefficient);
          const imag=parts?Number(parts[2]):coefficient.endsWith('i')?Number(coefficient.slice(0,-1)):0;
          assert.ok(Math.abs(real-z.re)<=5e-7&&Math.abs(imag-z.im)<=5e-7);
        }
      }
    }
  }
});
test('helper probabilities contain no logical information for these selected faults',()=>{
  const expected={
    none:[1,0,0,0], X0:[0,0,1,0], X1:[0,0,0,1], X2:[0,1,0,0], Z1:[1,0,0,0], X0X1:[0,1,0,0], RX90:[0.5,0,0,0.5],
  };
  for(const start of starts) for(const fault of faults) {
    const r=extract(start,fault);
    r.branches.forEach((b,i)=>near(b.p,expected[fault][i]));
    if(fault==='Z1'||fault==='X0X1') continue; // These are not covered by the single-X decoder guarantee.
    for(const [i,b] of r.branches.entries()){
      if(!b.data)continue;
      const repairs=[null,2,0,1], q=repairs[i];
      const repaired=q===null?b.data:apply1(b.data,X,q);
      near(abs2(inner(repaired,r.encoded)),1); // Restored up to global phase, even after a branch of the coherent rotation.
    }
  }
  const phase=extract('plus','Z1');
  near(abs2(inner(phase.encoded,phase.branches[0].data!)),0);
  const double=extract('0','X0X1');
  near(abs2(inner(double.encoded,apply1(double.branches[1].data!,X,2))),0);
});
test('independent guess, default output and malformed settings',()=>{
  assert.equal(guess.choices[guess.answer],'11');
  assert.equal(runMathLab(mathLab,defaults(mathLab)).find(r=>r.label==='Ideal chance of helpers 11')?.value,'≈ 1.000000');
  for(const v of [{...defaults(mathLab),start:'bad'}, {...defaults(mathLab),fault:'X9'}, {start:'plus'}, {...defaults(mathLab),extra:'0'}])
    assert.throws(()=>runMathLab(mathLab,v),InputError);
});
