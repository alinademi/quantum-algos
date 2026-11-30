import test from 'node:test';
import assert from 'node:assert/strict';
import * as q from '../quantum.ts';
import { type GMatrix, g, multiply, parseGaussianMatrix as M } from './conjugate-transpose.ts';
import { guess, kronecker, vectorTensor, mathLab } from './tensor-product.ts';
import { defaults, runMathLab } from './math-lab.ts';

const X=M('0 1;1 0'),I=M('1 0;0 1'),zero=M('1;0'),one=M('0;1');
const Col=(...xs:number[]):GMatrix=>xs.map(x=>[g(BigInt(x))]);
const asQ=(m:GMatrix)=>m.map(r=>r.map(z=>q.c(Number(z.re),Number(z.im))));
const asG=(m:q.Matrix)=>m.map(r=>r.map(z=>g(BigInt(z.re),BigInt(z.im))));
const norm2=(v:GMatrix)=>v.reduce((s,row)=>s+row[0].re**2n+row[0].im**2n,0n);

test('worked vector example and left-factor-first basis labels',()=>{
  assert.deepEqual(vectorTensor(M('2;3'),M('5;7')),Col(10,14,15,21));
  assert.deepEqual(vectorTensor(zero,one),Col(0,1,0,0));
  assert.deepEqual(vectorTensor(one,zero),Col(0,0,1,0));
  assert.notDeepEqual(vectorTensor(zero,one),vectorTensor(one,zero));
});

test('matrix block example and which wire flips',()=>{
  const xi=kronecker(X,I),ix=kronecker(I,X),v=Col(0,1,0,0);
  assert.deepEqual(xi,[[g(0n),g(0n),g(1n),g(0n)],[g(0n),g(0n),g(0n),g(1n)],[g(1n),g(0n),g(0n),g(0n)],[g(0n),g(1n),g(0n),g(0n)]]);
  assert.deepEqual(multiply(xi,v),Col(0,0,0,1)); // |01> -> |11>
  assert.deepEqual(multiply(ix,v),Col(1,0,0,0)); // |01> -> |00>
  assert.deepEqual(multiply(xi,v),asG(q.apply1(q.basis(2,1),q.X,0).map(z=>[z])));
  assert.deepEqual(multiply(ix,v),asG(q.apply1(q.basis(2,1),q.X,1).map(z=>[z])));
});

test('independent quantum.ts products, multiplicative shapes and norm',()=>{
  const rand=q.rng(88);
  const random=(m:number,n:number)=>Array.from({length:m},()=>Array.from({length:n},()=>g(BigInt(Math.floor(rand()*7)-3),BigInt(Math.floor(rand()*7)-3))));
  for(let k=0;k<60;k++){
    const m=k%3+1,n=Math.floor(k/3)%3+1,p=Math.floor(k/9)%3+1,r=Math.floor(k/27)%3+1;
    const a=random(m,n),b=random(p,r),uv=vectorTensor(random(m,1),random(p,1)),ab=kronecker(a,b);
    assert.equal(ab.length,m*p);
    assert.ok(ab.every(row=>row.length===n*r));
    assert.equal(uv.length,m*p);
    assert.deepEqual(ab,asG(q.kron(asQ(a),asQ(b))));
    const u=random(m,1),v=random(p,1),w=vectorTensor(u,v);
    assert.deepEqual(w,asG(q.tensor(asQ(u).map(row=>row[0]),asQ(v).map(row=>row[0])).map(z=>[z])));
    assert.equal(norm2(w),norm2(u)*norm2(v));
  }
});

test('local action on product vectors and mixed-product identity with compatible shapes',()=>{
  const rand=q.rng(57);
  const make=(m:number,n:number)=>Array.from({length:m},()=>Array.from({length:n},()=>g(BigInt(Math.floor(rand()*5)-2),BigInt(Math.floor(rand()*5)-2))));
  for(let k=0;k<45;k++){
    const m=k%3+1,n=Math.floor(k/3)%3+1,p=Math.floor(k/9)%3+1,r=Math.floor(k/27)%3+1;
    const a=make(m,n),b=make(p,r),c=make(n,2),d=make(r,3),u=make(n,1),v=make(r,1);
    const left=multiply(kronecker(a,b),vectorTensor(u,v)),right=vectorTensor(multiply(a,u),multiply(b,v));
    assert.deepEqual(left,right);
    assert.deepEqual(multiply(kronecker(a,b),kronecker(c,d)),kronecker(multiply(a,c),multiply(b,d)));
  }
  // Left-hand product exists but the separate products on RHS do not.
  const a=M('1 2'),b=M('1 2 3'),c=M('1;2;3'),d=M('1;2');
  assert.equal(multiply(kronecker(a,b),kronecker(c,d)).length,1);
  assert.throws(()=>multiply(a,c),/columns/);
  assert.throws(()=>multiply(b,d),/columns/);
});

test('qubit dimensions double; not every combined vector is a tensor of two local vectors',()=>{
  let v=M('1');
  for(let k=0;k<8;k++){
    assert.equal(v.length,2**k);
    v=vectorTensor(v,zero);
  }
  // Any two local two-coordinate vectors have w0*w3 = w1*w2.
  const rand=q.rng(39);
  for(let k=0;k<30;k++){
    const u=Array.from({length:2},()=>[q.c(Math.floor(rand()*5)-2,Math.floor(rand()*5)-2)]);
    const x=Array.from({length:2},()=>[q.c(Math.floor(rand()*5)-2,Math.floor(rand()*5)-2)]);
    const w=asQ(vectorTensor(asG(u),asG(x))).map(row=>row[0]);
    assert.deepEqual(asG([[q.mul(w[0],w[3])]]),asG([[q.mul(w[1],w[2])]]));
  }
  const bell=Col(1,0,0,1);
  const w=asQ(bell).map(r=>r[0]);
  assert.notDeepEqual(q.mul(w[0],w[3]),q.mul(w[1],w[2]));
  assert.equal(norm2(bell),2n);
  const normalized=w.map(z=>q.c(z.re/Math.sqrt(2),z.im/Math.sqrt(2)));
  assert.ok(Math.abs(normalized.reduce((s,z)=>s+z.re*z.re+z.im*z.im,0)-1)<1e-15);
  assert.ok(Math.abs(q.mul(normalized[0],normalized[3]).re-0.5)<1e-15);
  assert.equal(q.mul(normalized[1],normalized[2]).re,0);
});

test('zero vector, exact huge entries, lab defaults and invalid shape',()=>{
  assert.deepEqual(vectorTensor(M('0;0'),M('1;2')),Col(0,0,0,0));
  assert.deepEqual(vectorTensor(M('1;2'),M('0;0')),Col(0,0,0,0));
  assert.deepEqual(kronecker(M('1000'),M('1000')),[[g(1_000_000n)]]);
  const rows=runMathLab(mathLab,defaults(mathLab));
  assert.equal(rows[0].value,'[10, 14, 15, 21]ᵀ');
  assert.equal(rows[1].value,'2 × 2 = 4');
  assert.equal(rows[3].value,'4 rows × 4 columns');
  assert.equal(rows[4].value,rows[5].value);
  assert.throws(()=>vectorTensor(M('1 2'),one),/columns/);
  assert.throws(()=>kronecker([],X));
  assert.throws(()=>runMathLab(mathLab,{...defaults(mathLab),u:'1;2;3;4'}));
  assert.ok(runMathLab(mathLab,{...defaults(mathLab),u:'1'}).at(-1)?.value.includes('one column per entry'));
});

test('guess agrees with the independently calculated starting example', () => {
  assert.equal(guess.choices[guess.answer], "[10, 14, 15, 21]ᵀ");
});
