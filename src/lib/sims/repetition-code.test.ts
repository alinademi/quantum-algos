import test from 'node:test';
import assert from 'node:assert/strict';
import { c, X, Y, Z, H, apply1, tensor, cnot, norm2, abs2, inner, type State } from '../quantum.ts';
import { repeatCode, modes, faults, guess, mathLab } from './repetition-code.ts';
import { starts, type Start } from './error-correction.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const h = Math.SQRT1_2;
const inputs: Record<Start,State> = {
  '0':[c(1),c(0)], '1':[c(0),c(1)], plus:[c(h),c(h)], minus:[c(h),c(-h)], 'plus-i':[c(h),c(0,h)], biased:[c(3/5),c(0,4/5)],
};
function near(a:number,b:number) { assert.ok(Math.abs(a-b)<1e-10,`${a} != ${b}`); }
function same(a:State,b:State) {
  assert.equal(a.length,b.length);
  a.forEach((z,i)=>{near(z.re,b[i].re);near(z.im,b[i].im);});
}
function allH(s:State):State { return [0,1,2].reduce((r,q)=>apply1(r,H,q),s); }

test('all modes, starts and faults against explicit encoding, five-wire ancilla extraction and decoding gates',()=>{
  for (const mode of modes) for(const start of starts) for(const fault of faults) {
    const input = inputs[start], frame = cnot(cnot(tensor(input,[c(1),c(0),c(0),c(0)]),0,1),0,2);
    const encoded = mode==='phase'? allH(frame):frame;
    let damaged=encoded;
    for (const term of fault.match(/.[012]/g) ?? []) {
      damaged=apply1(damaged,{X,Y,Z}[term[0] as 'X'|'Y'|'Z'],Number(term[1]));
    }
    const checkFrame=mode==='phase'?allH(damaged):damaged;
    let joint=tensor(checkFrame,[c(1),c(0),c(0),c(0)]);
    for(const [control,target] of [[0,3],[1,3],[1,4],[2,4]]) joint=cnot(joint,control,target);
    const probabilities=[0,0,0,0];
    joint.forEach((z,i)=>probabilities[i%4]+=abs2(z));
    const syndrome=probabilities.indexOf(Math.max(...probabilities));
    const repair=[null,2,0,1][syndrome];
    let repairedFrame=joint.filter((_,i)=>i%4===syndrome);
    // These Pauli faults produce a definite branch, so no renormalization needed.
    if(repair!==null) repairedFrame=apply1(repairedFrame,X,repair);
    const repaired=mode==='phase'?allH(repairedFrame):repairedFrame;
    const decoded=cnot(cnot(repairedFrame,0,2),0,1);
    const logical=[decoded[0],decoded[4]];
    decoded.forEach((z,i)=>{if(i!==0&&i!==4) near(abs2(z),0);});
    const r=repeatCode(mode,start,fault);
    same(r.input,input);same(r.frame,frame);same(r.encoded,encoded);same(r.damaged,damaged);
    same(r.damagedFrame,checkFrame);same(r.repairedFrame,repairedFrame);same(r.repaired,repaired);same(r.output,logical);
    r.probabilities.forEach((p,i)=>near(p,probabilities[i]));
    assert.equal(r.syndrome,syndrome);assert.equal(r.repair,repair);
    for(const s of [r.input,r.encoded,r.damaged,r.repaired,r.output]) near(norm2(s),1);
    near(r.probabilities.reduce((a,b)=>a+b,0),1);
    near(r.fidelity,abs2(inner(input,logical)));
    const rows=Object.fromEntries(runMathLab(mathLab,{mode,start,fault}).map(row=>[row.label,row.value]));
    assert.equal(rows['Ideal syndrome'],syndrome.toString(2).padStart(2,'0'));
    assert.equal(rows['Physical correction'],repair===null?'None':(mode==='phase'?'Z':'X')+' on q'+repair);
    const fidelity=abs2(inner(input,logical));
    assert.ok(Math.abs(Number(rows['Squared fidelity with input'].slice(2))-fidelity)<=5e-7);
    assert.equal(rows['Selected state restored?'],Math.abs(fidelity-1)<1e-10?'Yes':'No');
    const displayed=rows['Decoded logical state'];
    for(const [i,z] of logical.entries()){
      const term=displayed.match(new RegExp('\\(([^)]+)\\)\\|'+i+'⟩'));
      const coefficient=term?.[1] ?? '0';
      const parts=coefficient.match(/^(-?\d+(?:\.\d+)?)([+-]\d+(?:\.\d+)?)i$/);
      const real=parts?Number(parts[1]):coefficient.endsWith('i')?0:Number(coefficient);
      const imag=parts?Number(parts[2]):coefficient.endsWith('i')?Number(coefficient.slice(0,-1)):0;
      assert.ok(Math.abs(real-z.re)<=5e-7&&Math.abs(imag-z.im)<=5e-7);
    }
  }
});
test('each code has the opposite blind spot, including a state-specific survival',()=>{
  for(const start of starts) for(const [mode,prefix] of [['bit','X'],['phase','Z']] as const) {
    near(repeatCode(mode,start,'none').fidelity,1);
    for(const q of [0,1,2] as const) near(repeatCode(mode,start,`${prefix}${q}`).fidelity,1);
  }
  for(const q of [0,1,2] as const) {
    near(repeatCode('bit','plus',`Z${q}`).fidelity,0);
    near(repeatCode('phase','plus',`X${q}`).fidelity,0);
    near(repeatCode('phase','plus',`Y${q}`).fidelity,0);
  }
  near(repeatCode('phase','0','Z0Z1').fidelity,0);
  near(repeatCode('bit','0','X0X1').fidelity,0);
  near(repeatCode('phase','0','X1').fidelity,1);
  near(repeatCode('phase','biased','X1').fidelity,49/625);
});
test('independently known Z1 repair and validation',()=>{
  const rows=runMathLab(mathLab,defaults(mathLab));
  assert.equal(rows.find(r=>r.label==='Ideal syndrome')?.value,'11');
  assert.equal(rows.find(r=>r.label==='Physical correction')?.value,'Z on q1');
  assert.equal(guess.choices[guess.answer],'Z on q1');
  const invalidValues: Record<string, string>[] = [{...defaults(mathLab),mode:'all'},{...defaults(mathLab),start:'unknown'},{...defaults(mathLab),fault:'Y9'},{start:'0',mode:'bit'},{...defaults(mathLab),extra:'0'}];
  for (const input of invalidValues)
    assert.throws(()=>runMathLab(mathLab,input),InputError);
});
