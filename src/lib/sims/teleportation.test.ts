import test from 'node:test';
import assert from 'node:assert/strict';
import { c, H, X, Z, apply1, cnot, tensor, normalize, basis, norm2, abs2, inner, scale, mul, expi, type State } from '../quantum.ts';
import { teleport, mathLab, guess } from './teleportation.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const h=Math.SQRT1_2;
const inputs:Record<string,State>={
  '0':[c(1),c(0)], '1':[c(0),c(1)], plus:[c(h),c(h)], minus:[c(h),c(-h)],
  'plus-i':[c(h),c(0,h)], biased:[c(3/5),c(0,4/5)],
};
const bits=['00','01','10','11'];
function near(a:number,b:number){assert.ok(Math.abs(a-b)<1e-10,`${a} != ${b}`);}
function same(a:State,b:State){
  assert.equal(a.length,b.length);
  a.forEach((z,i)=>{near(z.re,b[i].re);near(z.im,b[i].im);});
}
function checkCircuit(input:State){
  const r=teleport(input);
  const initial=tensor(input,basis(2,0));
  const pair=cnot(apply1(initial,H,1),1,2);
  const pre=apply1(cnot(pair,0,1),H,0);
  same(r.initial,initial);same(r.shared,pair);same(r.beforeRead,pre);
  same(r.shared,tensor(input,[c(h),c(0),c(0),c(h)]));
  for(const s of [r.initial,r.shared,r.beforeRead]) near(norm2(s),1);
  near(r.branches.reduce((p,branch)=>p+branch.p,0),1);
  for(const [k,branch] of r.branches.entries()){
    assert.equal(branch.bits,bits[k]);
    const a=bits[k][0]==='1',b=bits[k][1]==='1';
    // Independent expected branch from an explicit one-qubit Pauli circuit.
    let expected=input;
    if(a) expected=apply1(expected,Z,0);
    if(b) expected=apply1(expected,X,0);
    near(branch.p,1/4);
    same(branch.bob,expected);
    same(branch.joint,tensor(basis(2,k),expected));
    const joint=normalize(pre.map((z,i)=>Math.floor(i/2)===k?z:c(0)));
    same(branch.joint,joint);
    near(norm2(branch.bob),1);near(norm2(branch.joint),1);
    let correction=expected;
    if(a) correction=apply1(correction,Z,0);
    if(b) correction=apply1(correction,X,0);
    same(branch.corrected,correction);
    same(branch.corrected,input.map(z=>scale(z,a&&b?-1:1)));
    near(norm2(branch.corrected),1);
    near(branch.fidelity,1);
    near(abs2(inner(input,branch.corrected)),1);
  }
  // A maximally mixed density matrix rules out input-dependent local odds
  // in any basis, not just the standard basis.
  assert.equal(r.beforeBits.length,2);
  same(r.beforeBits[0],[c(0.5),c(0)]);
  same(r.beforeBits[1],[c(0),c(0.5)]);
  return r;
}

test('all 24 lab settings: Bell preparation, gates, all branches, Pauli corrections, and no signaling',()=>{
  assert.deepEqual(mathLab.controls[0].options?.map(o=>o.value),Object.keys(inputs));
  assert.deepEqual(mathLab.controls[1].options?.map(o=>o.value),bits);
  for(const [start,input] of Object.entries(inputs)){
    const r=checkCircuit(input);
    for(const [k,outcome] of bits.entries()){
      const rows=runMathLab(mathLab,{start,bits:outcome});
      const find=(label:string)=>rows.find(row=>row.label===label)?.value;
      for(const expected of bits) assert.equal(find('Ideal chance of Alice’s bits '+expected),'≈ 0.250000');
      assert.equal(find('Bob’s ideal chance of 0 before he knows the bits'),'≈ 0.500000');
      assert.equal(find('Bob’s ideal chance of 1 before he knows the bits'),'≈ 0.500000');
      assert.equal(find('Squared fidelity with starting qubit |⟨input|corrected⟩|²'),'≈ 1.000000');
      assert.equal(find('Correction after receiving bits '+outcome),['I then I','I then X','Z then I','Z then X'][k]+' (I is no change)');
      assert.ok(find('Conditional Bob state (before correction)'));
      assert.ok(find('Conditional joint state for Alice’s selected bits '+r.branches[k].bits));
    }
  }
});
test('arbitrary pure states, including complex phase and global phase',()=>{
  for(const theta of [0,Math.PI/5,Math.PI/2,2*Math.PI/3,Math.PI])
    for(const phi of [-1.7,0,0.51,Math.PI])
      for(const global of [0,0.8]){
        const input=[c(Math.cos(theta/2)),scale(expi(phi),Math.sin(theta/2))].map(z=>mul(z,expi(global)));
        checkCircuit(input);
      }
});
test('independent guess, reader input errors, and invalid qubit vectors',()=>{
  assert.equal(guess.choices[guess.answer],'0 and 1 equally likely');
  const d=defaults(mathLab);
  assert.equal(runMathLab(mathLab,d).find(row=>row.label==='Bob’s ideal chance of 0 before he knows the bits')?.value,'≈ 0.500000');
  for(const v of [{...d,start:'bad'},{...d,bits:'20'},{start:'0'},{...d,extra:'1'}])
    assert.throws(()=>runMathLab(mathLab,v),InputError);
  for(const s of [[c(1)],[c(1),c(1)],[c(0),c(0)],[c(NaN),c(1)],[c(Infinity),c(0)]])
    assert.throws(()=>teleport(s),InputError);
});
