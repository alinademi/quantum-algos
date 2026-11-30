import test from 'node:test';
import assert from 'node:assert/strict';
import * as q from '../quantum.ts';
import { scalarSolution, qubitSolution, parseTime, mathLab, DISPLAY_TOLERANCE } from './calculus-odes.ts';
import { defaults,runMathLab } from './math-lab.ts';

function close(a:number,b:number,epsilon=DISPLAY_TOLERANCE){assert.ok(Math.abs(a-b)<=epsilon, `${a} differs from ${b}`);}
function closeState(a:q.State,b:q.State,epsilon=DISPLAY_TOLERANCE){a.forEach((z,j)=>{close(z.re,b[j].re,epsilon);close(z.im,b[j].im,epsilon);});}
const generator=(s:q.State)=>q.matVec(q.X,s).map(z=>q.mul(q.c(0,-1),z));

test('scalar initial-value solution, text figures and exact independent central differences',()=>{
  assert.deepEqual(scalarSolution(0n),{value:1n,rate:0n});
  assert.deepEqual(scalarSolution(2n),{value:5n,rate:4n});
  for(let t=-20n;t<=20n;t++){
    assert.equal(scalarSolution(t+1n).value-scalarSolution(t-1n).value,2n*scalarSolution(t).rate);
    assert.equal((t+1n)**2n-(t-1n)**2n,4n*t); // derivative of y=t², same as y=t²+1
  }
});
test('qubit evolution matches independent gate construction, generator, norms, and finite differences',()=>{
  closeState(qubitSolution(0).state,q.ket0());
  closeState(qubitSolution(Math.PI/2).state,[q.c(0),q.c(0,-1)]);
  assert.deepEqual(q.matMul(q.X,q.X),q.I);
  const random=q.rng(805);
  for(let j=0;j<100;j++){
    const t=200*random()-100,o=qubitSolution(t);
    closeState(o.state,q.matVec(q.RX(2*t),q.ket0()));
    closeState(o.rate,generator(o.state));close(o.normSquared,1);
    close(2*q.inner(o.state,o.rate).re,0);
    const h=1e-4;
    if(Math.abs(t)+h<=100){
      const p=qubitSolution(t+h).state,m=qubitSolution(t-h).state;
      const derivative=p.map((z,k)=>q.scale(q.sub(z,m[k]),1/(2*h)));
      closeState(derivative,o.rate);
    }
    const backwards=q.matVec(q.RX(-2*t),o.state);
    closeState(backwards,q.ket0());
  }
});
test('counterexamples for dropping Hermiticity or time-independence',()=>{
  const t=1;
  const y0=q.ket0(), growing=y0.map(z=>q.scale(z,Math.exp(t)));
  const H=q.I.map(r=>r.map(z=>q.mul(q.c(0,1),z)));
  const growthDerivative=q.matVec(H,growing).map(z=>q.mul(q.c(0,-1),z));
  closeState(growthDerivative,growing);
  close(q.norm2(growing),Math.exp(2*t));assert.ok(q.norm2(growing)>1);
  const correct=qubitSolution(t*t/2),wrong=qubitSolution(t*t);
  closeState(correct.rate.map(z=>q.scale(z,t)),generator(correct.state).map(z=>q.scale(z,t)));
  const wrongDerivative=wrong.rate.map(z=>q.scale(z,2*t)),wanted=generator(wrong.state).map(z=>q.scale(z,t));
  assert.ok(q.norm2(wrongDerivative.map((z,i)=>q.sub(z,wanted[i])))>0.5);
});
test('input validation and numerical display',()=>{
  const rows=runMathLab(mathLab,defaults(mathLab));
  assert.ok(rows.some(r=>r.label==="Scalar derivative y'(t)"&&r.value==='4'));
  assert.ok(rows.some(r=>r.label==='Qubit squared norm'&&r.value==='≈ 1.00000000'));
  for(const t of ['','NaN','Infinity','101','-101','1e2','abc'])assert.throws(()=>parseTime(t));
  for(const t of ['-100','100','0','.5','-1.2'])assert.ok(Number.isFinite(parseTime(t)));
  assert.throws(()=>qubitSolution(NaN));
  assert.throws(()=>runMathLab(mathLab,{t:'1/2',qt:'0'}));
});
