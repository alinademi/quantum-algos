import test from 'node:test';
import assert from 'node:assert/strict';
import { c, basis, tensor, apply1, cnot, H, X, Y, Z, inner, norm2, abs2, type State } from '../quantum.ts';
import { shorCode, checks, faults, mathLab, guess, type Fault } from './shor-code.ts';
import { starts, type Start } from './error-correction.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const h=Math.SQRT1_2;
const inputs:Record<Start,State>={
  '0':[c(1),c(0)],'1':[c(0),c(1)],plus:[c(h),c(h)],minus:[c(h),c(-h)],'plus-i':[c(h),c(0,h)],biased:[c(3/5),c(0,4/5)],
};
function near(a:number,b:number) { assert.ok(Math.abs(a-b)<1e-10,`${a} != ${b}`); }
function same(a:State,b:State) {
  assert.equal(a.length,b.length);
  a.forEach((z,i)=>{near(z.re,b[i].re);near(z.im,b[i].im);});
}
const anchors=[0,3,6];
const bitGates=anchors.flatMap(q=>[[q,q+1],[q,q+2]]);
function encode(input:State) {
  let s=tensor(input,basis(8,0));
  s=cnot(cnot(s,0,3),0,6);
  for(const q of anchors) s=apply1(s,H,q);
  for(const [q,t] of bitGates) s=cnot(s,q,t);
  return s;
}
function decode(s:State) {
  for(const [q,t] of [...bitGates].reverse()) s=cnot(s,q,t);
  for(const q of anchors) s=apply1(s,H,q);
  s=cnot(cnot(s,0,6),0,3);
  return s;
}
function faultGate(s:State,f:Fault) {
  return f==='none'?s:apply1(s,{X,Y,Z}[f[0] as 'X'|'Y'|'Z'],Number(f[1]));
}
const independentChecks=['ZZIIIIIII','IZZIIIIII','IIIZZIIII','IIIIZZIII','IIIIIIZZI','IIIIIIIZZ','XXXXXXIII','IIIXXXXXX'];
function checkGate(s:State,g:string) {
  return g.split('').reduce((v,p,q)=>p==='I'?v:apply1(v,{X,Y,Z}[p as 'X'|'Y'|'Z'],q),s);
}
// Expected independent parity table from three bit-flip blocks and two
// adjacent phase-block comparisons. A Z anywhere in one block swaps its GHZ sign.
function parity(f:Fault) {
  if(f==='none') return '00000000';
  const q=Number(f[1]),block=Math.floor(q/3),local=q%3;
  const bit=f[0]==='Z'?'00':['10','11','01'][local];
  const phase=f[0]==='X'?'00':['10','11','01'][block];
  return ['00','00','00'].map((s,b)=>b===block?bit:s).join('')+phase;
}

test('Shor code encodes and corrects every single Pauli fault on every input, checked by independent gates',()=>{
  assert.deepEqual(checks,independentChecks);
  const all:Fault[]=['none',...(['X','Y','Z'] as const).flatMap(p=>Array.from({length:9},(_,q)=>`${p}${q}` as Fault))];
  assert.deepEqual(faults,all);
  const syndromeSet=new Set(all.map(parity));
  assert.equal(syndromeSet.size,22);
  for(const start of starts) for(const fault of all) {
    const r=shorCode(start,fault);
    const input=inputs[start],encoded=encode(input),damaged=faultGate(encoded,fault);
    const expected=parity(fault);
    const equivalents=all.filter(f=>parity(f)===expected);
    assert.equal(r.syndrome,expected);
    assert.deepEqual(r.equivalent,equivalents);
    assert.equal(r.repair,equivalents[0]);
    assert.equal(r.distinctSyndromes,22);
    r.codewordNorms.forEach(n=>near(n,1));
    same(r.input,input);same(r.encoded,encoded);same(r.damaged,damaged);
    independentChecks.forEach((g,k)=>{
      const sign=expected[k]==='0'?1:-1;
      assert.equal(r.eigenvalues[k],sign);
      const result=checkGate(damaged,g);
      same(result,damaged.map(z=>c(sign*z.re,sign*z.im)));
    });
    const corrected=faultGate(damaged,equivalents[0]),decoded=decode(corrected);
    same(r.corrected,corrected);same(r.corrected,encoded);
    const logical=[decoded[0],decoded[256]];
    same(r.output,logical);same(logical,input);
    decoded.forEach((z,i)=>{if(i!==0&&i!==256)near(abs2(z),0);});
    for(const s of [r.input,r.encoded,r.damaged,r.corrected,r.output])near(norm2(s),1);
    near(r.fidelity,abs2(inner(input,logical)));near(r.fidelity,1);
    const rows=runMathLab(mathLab,{start,fault});
    assert.equal(rows.find(x=>x.label.startsWith('Ideal syndrome'))?.value,expected);
    assert.equal(rows.find(x=>x.label==='Number of faults with this syndrome')?.value,String(equivalents.length));
  }
});

test('codewords orthonormal and Knill-Laflamme condition for the entire single-Pauli span',()=>{
  const basisStates=[encode(inputs['0']),encode(inputs['1'])];
  near(norm2(basisStates[0]),1);near(norm2(basisStates[1]),1);
  near(abs2(inner(basisStates[0],basisStates[1])),0);
  const errored=faults.map(f=>basisStates.map(s=>faultGate(s,f)));
  for(const a of errored) for(const b of errored) {
    near(abs2(inner(a[0],b[1])),0);near(abs2(inner(a[1],b[0])),0);
    const u=inner(a[0],b[0]),v=inner(a[1],b[1]);
    near(u.re,v.re);near(u.im,v.im);
  }
});
test('Z degeneracy guess and invalid settings',()=>{
  assert.equal(guess.choices[guess.answer],'3');
  const rows=runMathLab(mathLab,defaults(mathLab));
  assert.equal(rows.find(x=>x.label.startsWith('Ideal syndrome'))?.value,'00000010');
  for(const input of [{...defaults(mathLab),start:'bad'},{...defaults(mathLab),fault:'X9'},{start:'0'},{...defaults(mathLab),extra:'0'}])
    assert.throws(()=>runMathLab(mathLab,input),InputError);
  assert.throws(()=>shorCode('unknown' as Start,'Z0'),InputError);
  assert.throws(()=>shorCode('0','X9' as Fault),InputError);
});
