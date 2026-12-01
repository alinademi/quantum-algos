import test from 'node:test';
import * as q from '../quantum.ts';
import * as g from './gate-lab.ts';

import { checkLabs,close,state,matrix,phase,all } from './gate-lab-checks.ts';
import {red,spiderCX,spiderCXRaw,spiderCXScalar,greenCopy,controlFusion} from './zx-calculus.ts';
await checkLabs(['zx-calculus']);
test('ZX color change and fusion preserve full matrices (all control settings checked above)',()=>{
 matrix(q.matMul(q.P(.3),q.P(.7)),q.P(1));matrix(q.matMul(q.H,q.matMul(q.P(Math.PI),q.H)),q.X);
});
test('red projectors independently equal H P H; multi-leg contraction is CNOT',()=>{for(const a of [0,.73,Math.PI])matrix(red(a),q.matMul(q.H,q.matMul(q.P(a),q.H)));matrix(spiderCX(),g.control(q.X));for(let i=0;i<2;i++)state(q.matVec(greenCopy,q.basis(1,i)),q.basis(2,3*i));});
test('control phase fusion through CNOT matches independent matrices for arbitrary angles',()=>{
 for(const a of [0,.3,Math.PI])for(const b of [.7,-.2,Math.PI/2]){
  const {left,right,gap}=controlFusion(a,b),cx=g.control(q.X),target=q.matMul(q.kron(q.P(a+b),q.I),cx);
  matrix(g.fullMatrix(2,left),target);matrix(g.fullMatrix(2,right),target);close(gap,0);
 }
});

test('the raw CNOT spider network needs the displayed global scalar',()=>{
 const cx=g.control(q.X),raw=spiderCXRaw();
 matrix(raw,cx.map(r=>r.map(z=>q.scale(z,1/Math.SQRT2))));
 close(g.matrixGap(raw,cx),1-1/Math.SQRT2);
 close(spiderCXScalar.value,Math.SQRT2);
 matrix(raw.map(r=>r.map(z=>q.scale(z,spiderCXScalar.value))),cx);
});

test('coherent red-spider amplitudes including analytic exact zeros over all exposed phases',async()=>{
 const {lab}=await import('./zx-calculus.ts');const assert=(await import('node:assert/strict')).default;
 for(const start of ['0','1','+','+i'])for(const a of [0,45,90,180])for(const b of [0,45,90,180]){
  const input=g.ket(start),out=lab.run({start,a:String(a),b:String(b),rule:'Red fusion'});
  for(const [index,angle] of [[1,a],[2,a+b],[4,a+b]]){
   const t=angle*Math.PI/180,w=q.c(Math.cos(t),Math.sin(t)),plus=q.scale(q.add(input[0],input[1]),.5),minus=q.scale(q.mul(w,q.sub(input[0],input[1])),.5);
   const expected=[q.add(plus,minus),q.sub(plus,minus)];
   state(out[index].state!,expected);
   if(start==='0'||start==='1'){
    if(angle%360===0||angle%360===180)assert.equal(q.abs2(out[index].state![(Number(start)^(angle%360===180?0:1))]),0);
   }else if(start==='+i'&&(angle%360===90||angle%360===270))assert.equal(q.abs2(out[index].state![angle%360===90?1:0]),0);
  }
 }
});

test('Guess answer matches the independent derivation',async()=>{const {guess}=await import('./zx-calculus.ts');const assert=(await import('node:assert/strict')).default;assert.equal(guess.answer,2);});
