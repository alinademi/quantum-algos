import test from 'node:test';
import assert from 'node:assert/strict';
import { c, X, Y, Z, H, P, apply1, basis, tensor, norm2, cnot, abs2, inner, measureQubit, type State, type Matrix } from '../quantum.ts';
import { protect, starts, errors, mathLab, guess, type Start } from './error-correction.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const eps=1e-10;
const near=(a:number,b:number)=>assert.ok(Math.abs(a-b)<=eps, a+' != '+b);
function same(a:State,b:State) {
  assert.equal(a.length,b.length);
  a.forEach((x,i)=>{near(x.re,b[i].re);near(x.im,b[i].im);});
}
const inputs:Record<Start,State>={
  '0':basis(1,0), '1':basis(1,1),
  plus:apply1(basis(1,0),H,0),
  minus:apply1(basis(1,1),H,0),
  'plus-i':apply1(apply1(basis(1,0),H,0),P(Math.PI/2),0),
  biased:[c(0.6),c(0,0.8)],
};

test('independent circuit with two helper qubits checks all starting states and faults',()=>{
  const expectedSyndrome = {'none':0,'X0':2,'X1':3,'X2':1,'Y0':2,'Y1':3,'Y2':1,'Z0':0,'Z1':0,'Z2':0,'X0X1':1};
  const expectedRepair = [null,2,0,1];
  const gates:Record<string,Matrix>={X,Y,Z};
  for(const start of starts) for(const error of errors){
    const input=inputs[start];
    const encoded=cnot(cnot(tensor(input,basis(2,0)),0,1),0,2);
    let damaged=encoded;
    if (error==='X0X1') damaged=apply1(apply1(damaged,X,0),X,1);
    else if (error!=='none') damaged=apply1(damaged,gates[error[0]],Number(error[1]));
    // Simulate the actual parity extraction circuit, then use the definite helper outcome.
    let withHelpers=tensor(damaged,basis(2,0));
    for (const [from,to] of [[0,3],[1,3],[1,4],[2,4]]) withHelpers=cnot(withHelpers,from,to);
    const probabilities=Array(4).fill(0);
    withHelpers.forEach((a,i)=>probabilities[i%4]+=abs2(a));
    const syndrome=expectedSyndrome[error];
    const expectedProbabilities=[0,0,0,0];expectedProbabilities[syndrome]=1;
    probabilities.forEach((x,i)=>near(x,expectedProbabilities[i]));
    const repair=expectedRepair[syndrome];
    // Strip off the helpers only once their state is known to be a single outcome.
    let repaired=withHelpers.filter((_,i)=>i%4===syndrome);
    if(repair!==null) repaired=apply1(repaired,X,repair);
    const decoded=cnot(cnot(repaired,0,2),0,1);
    const logical=[decoded[0],decoded[4]];
    const r=protect(start,error);
    same(r.input,input);same(r.encoded,encoded);same(r.damaged,damaged);
    assert.equal(r.syndrome,syndrome);
    r.probabilities.forEach((x,i)=>near(x,expectedProbabilities[i]));
    same(r.corrected,repaired);same(r.output,logical);
    for (const state of [r.input,r.encoded,r.damaged,r.corrected,r.output]) near(norm2(state),1);
    near(r.probabilities.reduce((a,b)=>a+b,0),1);
    near(r.fidelity,abs2(inner(input,logical)));
    decoded.forEach((a,i)=>{if(i!==0&&i!==4) near(abs2(a),0);});
  }
});

test('bit-flip protection succeeds, phase and double-flip faults can be invisible to the guarantee',()=>{
  for (const start of starts) for (const error of ['none','X0','X1','X2'] as const)
    near(protect(start,error).fidelity,1);
  for (const error of ['Z0','Z1','Z2','Y0','Y1','Y2'] as const)
    near(protect('plus',error).fidelity,0);
  near(protect('0','X0X1').fidelity,0);
  near(protect('plus','X0X1').fidelity,1); // Specific eigenstate hides a failure of the code.
  near(protect('0','Z0').fidelity,1);
  const r=protect('biased','Z2');
  near(r.fidelity,49/625); // |9/25 - 16/25|^2
});

test('lab readouts and guess, every setting and malformed values',()=>{
  const r=runMathLab(mathLab,defaults(mathLab));
  assert.equal(r.find(row=>row.label.startsWith('Ideal parity-check bits'))?.value,'11');
  assert.equal(r.find(row=>row.label==='Bit-flip decoder applies')?.value,'X on q1');
  assert.equal(r.find(row=>row.label==='Squared fidelity with input')?.value,'≈ 1.000000');
  assert.equal(guess.choices[guess.answer],'11');
  for(const start of starts) for(const error of errors){
    const rows=runMathLab(mathLab,{start,error});
    assert.equal(rows.length,10);
    assert.match(rows[0].value,/^≈ /);
  }
  for(const values of [{...defaults(mathLab),start:'random'}, {...defaults(mathLab),error:'X3'}, {start:'plus'}, {...defaults(mathLab),extra:'0'}])
    assert.throws(()=>runMathLab(mathLab,values),InputError);
});
