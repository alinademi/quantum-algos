import test from 'node:test';
import assert from 'node:assert/strict';
import { guess, differenceRates,gradient,mathLab } from './derivatives.ts';
import { defaults,runMathLab } from './math-lab.ts';
import * as q from '../quantum.ts';
import { fraction } from './matrices.ts';

test('text examples use exact fractions and verify the kink limits',()=>{
  assert.deepEqual(differenceRates('square',2n,2n),{left:fraction(7n,2n),right:fraction(9n,2n),derivative:4n});
  assert.deepEqual(gradient(2n,1n),[4n,4n]);
  for(const k of [1n,2n,7n,1000n]){
    const r=differenceRates('absolute',0n,k);
    assert.deepEqual(r.left,fraction(-1n,1n));assert.deepEqual(r.right,fraction(1n,1n));assert.equal(r.derivative,null);
  }
  const G=(x:bigint,y:bigint)=>x===0n&&y===0n?fraction(0n,1n):fraction(x*y,x*x+y*y);
  for(const t of [-3n,-1n,1n,2n]){
    assert.deepEqual(G(t,0n),fraction(0n,1n));assert.deepEqual(G(0n,t),fraction(0n,1n));
    assert.deepEqual(G(t,t),fraction(1n,2n));
  }
});
test('finite difference quotient independently expands to 2x ± h; gradient coordinates from separate changes',()=>{
  const rng=q.rng(431);
  for(let j=0;j<200;j++){
    const x=BigInt(Math.floor(rng()*201)-100),y=BigInt(Math.floor(rng()*201)-100),k=BigInt(1+Math.floor(rng()*1000));
    const rates=differenceRates('square',x,k);
    assert.deepEqual(rates.left,fraction(2n*x*k-1n,k));
    assert.deepEqual(rates.right,fraction(2n*x*k+1n,k));
    assert.equal(rates.derivative,2n*x);
    const [a,b]=gradient(x,y);
    const F=(u:bigint,v:bigint)=>u*u+2n*v*v;
    assert.equal(F(x+1n,y)-F(x-1n,y),2n*a);
    assert.equal(F(x,y+1n)-F(x,y-1n),2n*b);
    // Exact first-order expansion: remainder is quadratic in the step.
    const p=BigInt(Math.floor(rng()*9)-4),r=BigInt(Math.floor(rng()*9)-4);
    const residual=F(x+p,y+r)-F(x,y)-a*p-b*r;
    assert.equal(residual,p*p+2n*r*r);
    assert.ok((a*p+b*r)**2n<=(a*a+b*b)*(p*p+r*r));
    // Central difference along the sim's gradient checks its predicted directional change.
    const along=F(x+a,y+b)-F(x-a,y-b);
    const independentNorm=(2n*x)**2n+(4n*y)**2n;
    assert.equal(along,2n*independentNorm);
    assert.equal(a*a+b*b,independentNorm);
    const abs=differenceRates('absolute',x,k);
    if(x!==0n)assert.equal(abs.derivative,x<0n?-1n:1n);
  }
});
test('lab validates the selected curve, point and positive step',()=>{
  const rows=runMathLab(mathLab,defaults(mathLab));
  assert.ok(rows.some(r=>r.label==='Slope from the right'&&r.value==='9/2'));
  assert.ok(rows.some(r=>r.label==='Gradient of F(x,y) = x² + 2y²'&&r.value==='(4, 4)'));
  assert.ok(runMathLab(mathLab,{curve:'absolute',x:'0',y:'1',k:'100'}).some(r=>r.value.includes('corner')));
  for(const k of ['0','-1','0.1','bad'])assert.throws(()=>runMathLab(mathLab,{curve:'square',x:'2',y:'1',k}));
  assert.throws(()=>runMathLab(mathLab,{curve:'unknown',x:'1',y:'0',k:'1'}));
  assert.throws(()=>runMathLab(mathLab,{curve:'square',x:'1.1',y:'0',k:'1'}));
});

test('guess agrees with the independently calculated starting example', () => {
  assert.equal(guess.choices[guess.answer], "4");
});
