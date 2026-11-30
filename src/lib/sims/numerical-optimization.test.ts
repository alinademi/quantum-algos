import test from 'node:test';
import assert from 'node:assert/strict';
import { fraction } from './matrices.ts';
import type { Fraction } from './matrices.ts';
import { guess, cost,slope,gradientStep,parseRational,mathLab } from './numerical-optimization.ts';
import { defaults,runMathLab } from './math-lab.ts';

const F=(n:bigint,d=1n)=>fraction(n,d);
const equal=(a:Fraction,b:Fraction)=>a.numerator*b.denominator===b.numerator*a.denominator;
test('all worked figures, overshoot, zero-slope local minimum and noisy step',()=>{
  const quiet=gradientStep('quadratic',F(2n),F(1n,4n),F(0n));
  assert.deepEqual(quiet,{trueSlope:F(4n),estimatedSlope:F(4n),next:F(1n),before:F(4n),after:F(1n),trend:'Decreased'});
  const overshoot=gradientStep('quadratic',F(2n),F(2n),F(0n));
  assert.deepEqual(overshoot.next,F(-6n));assert.deepEqual(overshoot.after,F(36n));assert.equal(overshoot.trend,'Increased');
  const still=gradientStep('unequal-wells',F(0n),F(1n,4n),F(0n));
  assert.deepEqual(still.trueSlope,F(0n));assert.deepEqual(still.next,F(0n));assert.deepEqual(still.after,F(0n));
  assert.deepEqual(cost('unequal-wells',F(3n)),F(-27n));
  // For -x² the derivative at 0 is zero while every nonzero point has lower cost.
  for(const x of [-1n,0n,1n])assert.deepEqual(F(-cost('quadratic',F(x)).numerator),F(-x*x));
  assert.deepEqual(slope('quadratic',F(0n)),F(0n));
  // Independent noisy central difference: right cost increased by 2.
  const right=1n+2n,left=1n;
  const estimated=F(right-left,2n);assert.deepEqual(estimated,F(1n));
  const noisy=gradientStep('quadratic',F(0n),F(1n,4n),estimated);
  assert.deepEqual(noisy.next,F(-1n,4n));assert.deepEqual(noisy.after,F(1n,16n));assert.equal(noisy.trend,'Increased');
});
test('quadratic exact iteration factor and convergence condition',()=>{
  for(let n=1n;n<=6n;n++)for(let d=1n;d<=6n;d++){
    const eta=F(n,d);
    for(let x=-4n;x<=4n;x++){
      const r=gradientStep('quadratic',F(x),eta,F(0n));
      assert.deepEqual(r.next,F((d-2n*n)*x,d));
      const cmp=(d-2n*n)**2n-d*d;
      const t=x===0n||cmp===0n?'Unchanged':cmp<0n?'Decreased':'Increased';
      assert.equal(r.trend,t);
      if(x!==0n)assert.equal(r.trend==='Decreased',n<d);
    }
  }
  assert.deepEqual(gradientStep('quadratic',F(-2n),F(1n),F(0n)).next,F(2n));
});
test('independent polynomial values and derivatives: exact rational central difference identity, nearby local minimum',()=>{
  // Evaluate using Horner's method rather than the direct degree-four expression.
  const evalW=(p:bigint,q:bigint)=>(((3n*p-16n*q)*p+18n*q*q)*p)*p;
  for(let p=-9n;p<=9n;p++)for(let q=1n;q<=5n;q++){
    assert.deepEqual(cost('unequal-wells',F(p,q)),F(evalW(p,q),q**4n));
    // W(x+h)-W(x-h) = 2h W'(x) + (24x-32)h³, with h=1/q.
    const delta=evalW(p+1n,q)-evalW(p-1n,q);
    const independent=F(delta-(24n*p-32n*q),2n*q**3n);
    assert.ok(equal(independent,slope('unequal-wells',F(p,q))));
    if(p!==0n&&p>=-q&&p<=q)assert.ok(cost('unequal-wells',F(p,q)).numerator>0n);
  }
  // A noisy difference changes by the difference of the errors divided by 2h.
  for(let h=1n;h<=4n;h++)for(let a=-3n;a<=3n;a++)for(let b=-3n;b<=3n;b++){
    const noNoise=gradientStep('quadratic',F(0n),F(1n),F(0n));
    const withNoise=gradientStep('quadratic',F(0n),F(1n),F(a-b,2n*h));
    const independent=F((h*h+a)-(h*h+b),2n*h);
    assert.deepEqual(noNoise.estimatedSlope,F(0n));
    assert.deepEqual(withNoise.estimatedSlope,independent);
    assert.deepEqual(withNoise.next,F(b-a,2n*h));
  }
});
test('lab handles exact bounded inputs, both cost choices and step errors',()=>{
  const result=runMathLab(mathLab,defaults(mathLab));
  assert.ok(result.some(r=>r.label==='Next point'&&r.value==='1'));
  assert.ok(result.some(r=>r.label==='True cost change'&&r.value==='Decreased'));
  const still=runMathLab(mathLab,{kind:'unequal-wells',x:'0',eta:'1/4',noise:'0'});
  assert.ok(still.some(r=>r.label==='True cost change'&&r.value==='Unchanged'));
  assert.deepEqual(parseRational('-1000/1000','x'),F(-1n));
  assert.deepEqual(parseRational('−1000/1000','x'),F(-1n));
  for(const text of ['','1.2','bad','1/0','1001','1/1001'])assert.throws(()=>parseRational(text,'x'));
  for(const eta of ['-1','0'])assert.throws(()=>runMathLab(mathLab,{kind:'quadratic',x:'2',eta,noise:'0'}));
});

test('guess agrees with the independently calculated starting example', () => {
  assert.equal(guess.choices[guess.answer], "1");
});
