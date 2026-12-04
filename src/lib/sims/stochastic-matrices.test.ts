import test from 'node:test';
import assert from 'node:assert/strict';
import { guess, applyStochastic, composeStochastic, isColumnStochastic, isProbabilityVector, columnSums, rowSums, parseMatrix2 as M, parseRational as F, type RationalMatrix, mathLab } from './stochastic-matrices.ts';
import { defaults, runMathLab } from './math-lab.ts';
import { fraction, type Fraction } from './matrices.ts';
import * as q from '../quantum.ts';

const v=(...a:string[])=>a.map(x=>F(x));
const first=M('3/4,1/2;1/4,1/2'), flip=M('0,1;1,0'),start=v('1','0');
function sameValue(a:Fraction,num:bigint,den:bigint) { return a.numerator*den===num*a.denominator; }

test('all worked coin steps, row and column sums and reverse composition',()=>{
  assert.ok(isColumnStochastic(first));
  assert.deepEqual(columnSums(first),v('1','1'));
  assert.deepEqual(rowSums(first),v('5/4','3/4'));
  assert.deepEqual(applyStochastic(first,start),v('3/4','1/4'));
  assert.deepEqual(applyStochastic(first,applyStochastic(first,start)),v('11/16','5/16'));
  assert.deepEqual(applyStochastic(composeStochastic(first,flip),start),v('1/4','3/4'));
  assert.deepEqual(applyStochastic(composeStochastic(flip,first),start),v('1/2','1/2'));
  const fair=M('1/2,1/2;1/2,1/2');
  for(let i=0n;i<=12n;i++) assert.deepEqual(applyStochastic(fair,[fraction(i,12n),fraction(12n-i,12n)]),v('1/2','1/2'));
});

test('conditions are necessary: negative entries, row convention and malformed dimensions',()=>{
  const neg=M('2,0;-1,1'), row=M('1,0;1/2,1/2');
  assert.deepEqual(columnSums(neg),v('1','1'));
  assert.deepEqual(neg.map(r=>r[0]),v('2','-1'));
  assert.ok(!isProbabilityVector(neg.map(r=>r[0])));
  assert.ok(!isColumnStochastic(neg));
  assert.deepEqual(rowSums(row),v('1','1'));
  assert.deepEqual(columnSums(row),v('3/2','1/2'));
  assert.ok(!isProbabilityVector(row.map(r=>r[0])));
  assert.ok(!isColumnStochastic(row));
  assert.ok(isColumnStochastic(M('1,1/2;0,1/2')));
  assert.throws(()=>applyStochastic(neg,start),/nonnegative/);
  assert.throws(()=>applyStochastic(row,start),/column/);
  assert.throws(()=>applyStochastic(first,v('1/2','1/4')),/probability/i);
  assert.throws(()=>applyStochastic(first,v('1')),/match/);
  assert.throws(()=>applyStochastic(first,v('-1','2')),/probability/i);
  assert.throws(()=>composeStochastic(first,[[F('1')]]),/column/);
  assert.throws(()=>isColumnStochastic([]));
});

test('independent integer path weights: stochastic maps preserve mass and compose for many rectangular maps',()=>{
  const den=11n;
  // Deterministic small integer weights with each column sum fixed independently.
  function cols(rows:number,columns:number,seed:number):bigint[][] {
    let s=seed;
    return Array.from({length:columns},()=>{
      const weights=Array<bigint>(rows).fill(0n);
      for(let i=0n;i<den;i++) {s=(s*73+19)%997; weights[s%rows]++;}
      return weights;
    });
  }
  const matrix=(a:bigint[][]):RationalMatrix=>a[0].map((_,i)=>a.map(c=>fraction(c[i],den)));
  for(let seed=0;seed<87;seed++){
    const ni=seed%3+1, mid=Math.floor(seed/3)%3+1, no=Math.floor(seed/9)%3+1;
    const a=cols(mid,ni,seed+37), b=cols(no,mid,seed+123), w=cols(ni,1,seed+7)[0];
    const A=matrix(a), B=matrix(b), p=w.map(x=>fraction(x,den)), C=composeStochastic(A,B);
    assert.ok(isColumnStochastic(A)&&isColumnStochastic(B)&&isColumnStochastic(C));
    const ap=applyStochastic(A,p), bp=applyStochastic(C,p);
    assert.ok(isProbabilityVector(ap)&&isProbabilityVector(bp));
    assert.deepEqual(bp,applyStochastic(B,ap));
    // Count all paths of pairs of transition tickets and initial tickets.
    for(let i=0;i<no;i++){
      let expected=0n;
      for(let j=0;j<ni;j++) for(let k=0;k<mid;k++) expected+=b[k][i]*a[j][k]*w[j];
      assert.ok(sameValue(bp[i],expected,den**3n));
    }
    // Each column equals the map of its basis probability vector.
    for(let j=0;j<ni;j++){
      const e=Array.from({length:ni},(_,k)=>fraction(k===j?1n:0n,1n));
      assert.deepEqual(applyStochastic(A,e),A.map(row=>row[j]));
    }
  }
});

test('exact rational parser, lab defaults, edge cases and rejected input',()=>{
  assert.deepEqual(F(' 12 / 24 '),F('1/2'));
  assert.deepEqual(F('0/999999999999'),F('0'));
  assert.throws(()=>F('1/0'));
  assert.throws(()=>F('1/-2'));
  assert.throws(()=>F('1/2/3'));
  assert.throws(()=>F('0.2'));
  assert.throws(()=>M('1,0;0'));
  const d=defaults(mathLab);
  assert.throws(()=>runMathLab(mathLab,{...d,p:'bad,0'}),/Initial probabilities p/);
  assert.throws(()=>runMathLab(mathLab,{...d,m:'1,0'}),/Matrix M/);
  assert.throws(()=>runMathLab(mathLab,{...d,n:'1,0'}),/Matrix N/);
  const rows=runMathLab(mathLab,d).map(r=>r.value);
  assert.deepEqual(rows,['1, 1','5/4, 3/4','1, 1','[1, 0]ᵀ','[3/4, 1/4]ᵀ','[11/16, 5/16]ᵀ','[[1/4, 1/2]; [3/4, 1/2]]','[1/4, 3/4]ᵀ','[1/2, 1/2]ᵀ','1']);
  const invalidValues: Record<string, string>[] = [{p:'1/3,1/3'}, {m:'2,0;-1,1'}, {n:'1,0;1/2,1/2'}, {p:'0,1,0'}, {p:'a,0'}];
  for (const bad of invalidValues)
    assert.throws(()=>runMathLab(mathLab,{...defaults(mathLab),...bad}));
});

test('quantum amplitudes need not be probabilities: Hadamard preserves squared norm',()=>{
  const state=q.apply1(q.ket1(),q.H,0);
  assert.ok(state[1].re<0);
  assert.equal(state[0].re+state[1].re,0);
  assert.ok(Math.abs(state.reduce((s,z)=>s+q.abs2(z),0)-1)<1e-15);
  const complex=q.apply1(q.plus(),q.S,0);
  assert.ok(complex[1].im>0);
  assert.ok(Math.abs(complex.reduce((s,z)=>s+q.abs2(z),0)-1)<1e-15);
});

test('guess agrees with the independently calculated starting example', () => {
  assert.equal(guess.choices[guess.answer], "[3/4, 1/4]ᵀ");
});
