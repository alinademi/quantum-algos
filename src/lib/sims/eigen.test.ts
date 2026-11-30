import test from 'node:test';
import assert from 'node:assert/strict';
import * as q from '../quantum.ts';
import { guess, eigenpairs, formatRadical, formatVector, parseReal2, mathLab } from './eigen.ts';
import type { Radical, IntMatrix2 } from './eigen.ts';
import { defaults, runMathLab } from './math-lab.ts';

// Exact independent product in the polynomial ring with s² = delta; values
// are represented with denominator 2, so a product has denominator 4.
function product(x: Radical,y: Radical):[bigint,bigint]{
  assert.equal(x.delta,y.delta);
  return [x.r*y.r+x.q*y.q*x.delta,x.r*y.q+x.q*y.r];
}
function check(A:IntMatrix2){
  const r=eigenpairs(A), [[a,b],[c,d]]=A;
  for(const pair of r.pairs){
    const {lambda:L,vector:[x,y]}=pair;
    const [lr,lq]=product(L,L);
    assert.deepEqual([lr-2n*(a+d)*L.r+4n*(a*d-b*c),lq-2n*(a+d)*L.q],[0n,0n]);
    assert.deepEqual(product(L,x),[2n*(a*x.r+b*y.r),2n*(a*x.q+b*y.q)]);
    assert.deepEqual(product(L,y),[2n*(c*x.r+d*y.r),2n*(c*x.q+d*y.q)]);
    // At least one vector coordinate is a nonzero exact integer.
    assert.ok([x,y].some(v=>v.q===0n&&v.r!==0n));
  }
  assert.equal(r.trace,a+d);assert.equal(r.determinant,a*d-b*c);
  assert.equal(r.pairs.length,(a-d)**2n+4n*b*c===0n?1:2);
  if(r.pairs.length===2){
    const [l,m]=r.pairs.map(p=>p.lambda);
    assert.deepEqual([l.r+m.r,l.q+m.q],[2n*(a+d),0n]);
    assert.deepEqual(product(l,m),[4n*(a*d-b*c),0n]);
  }
}
test('worked examples and edge cases, independently multiplied',()=>{
  const A:IntMatrix2=[[2n,1n],[1n,2n]];
  check(A);
  const r=eigenpairs(A);
  assert.deepEqual(r.pairs.map(p=>formatRadical(p.lambda)),['3','1']);
  assert.deepEqual(r.pairs.map(p=>formatVector(p.vector)),['(1, 1)ᵀ','(1, -1)ᵀ']);
  assert.deepEqual([r.trace,r.determinant,r.delta],[4n,3n,4n]);
  const mat=[[q.c(2),q.c(1)],[q.c(1),q.c(2)]];
  assert.deepEqual(q.matVec(mat,[q.c(1),q.c(1)]),[q.c(3),q.c(3)]);
  assert.deepEqual(q.matVec(mat,[q.c(1),q.c(-1)]),[q.c(1),q.c(-1)]);
  assert.deepEqual(q.matVec(mat,[q.c(1),q.c(0)]),[q.c(2),q.c(1)]);
  const jordan:IntMatrix2=[[1n,1n],[0n,1n]];
  check(jordan);
  const jr=eigenpairs(jordan);assert.equal(jr.pairs.length,1);assert.equal(jr.scalar,false);assert.equal(formatVector(jr.pairs[0].vector),'(1, 0)ᵀ');assert.equal(formatRadical(jr.pairs[0].lambda),'1');
  const rotation:IntMatrix2=[[0n,-1n],[1n,0n]];
  check(rotation);assert.deepEqual(eigenpairs(rotation).pairs.map(p=>formatRadical(p.lambda)),['i','-i']);
  const singular:IntMatrix2=[[0n,0n],[0n,1n]];
  check(singular);assert.deepEqual(eigenpairs(singular).pairs.map(p=>formatRadical(p.lambda)),['0','1']);
  const scalar:IntMatrix2=[[2n,0n],[0n,2n]];
  check(scalar);assert.equal(eigenpairs(scalar).scalar,true);
  const irrational=eigenpairs([[1n,1n],[1n,0n]]);
  assert.deepEqual(irrational.pairs.map(p=>formatRadical(p.lambda)),['(1+√5)/2','(1-√5)/2']);
  assert.equal(formatRadical({r:2n,q:1n,delta:-8n}),'1+i√2');
  assert.equal(formatRadical({r:0n,q:1n,delta:12000000n}),'1000√3');
});

test('all small real matrices satisfy the characteristic polynomial and Av = λv exactly',()=>{
  for(let a=-3n;a<=3n;a++)for(let b=-3n;b<=3n;b++)for(let c=-3n;c<=3n;c++)for(let d=-3n;d<=3n;d++)check([[a,b],[c,d]]);
});
test('lab allows bounded whole-number matrices and reports exact output',()=>{
  const r=runMathLab(mathLab,defaults(mathLab));
  assert.ok(r.some(row=>row.value==='3; (1, 1)ᵀ'));
  assert.ok(r.some(row=>row.value==='1; (1, -1)ᵀ'));
  assert.deepEqual(parseReal2('-1000 1000; 0 -5'),[[-1000n,1000n],[0n,-5n]]);
  for(const a of ['1 2','1 2; 3','1,1 2; 3 4','1.5 2; 3 4','1001 2; 3 4',''])assert.throws(()=>runMathLab(mathLab,{a}));
  assert.throws(()=>runMathLab(mathLab,{a:'i 0; 0 0'}),/real whole numbers/);
  assert.throws(()=>runMathLab(mathLab,{a:'bad 0; 0 0'}),/real whole numbers/);
  assert.ok(runMathLab(mathLab,{a:'0 0; 0 0'}).some(row=>row.value==='Every nonzero vector'));
});

test('guess agrees with the independently calculated starting example', () => {
  assert.equal(guess.choices[guess.answer], "3; (1, 1)ᵀ");
});
