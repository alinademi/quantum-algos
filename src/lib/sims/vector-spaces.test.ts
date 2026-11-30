import test from 'node:test';
import assert from 'node:assert/strict';
import { guess, combination, spanData, mathLab } from './vector-spaces.ts';
import { parseVector, parseComplex, type ZComplex } from './vectors.ts';
import { defaults, runMathLab } from './math-lab.ts';
import * as q from '../quantum.ts';

const vec=(s:string)=>parseVector(s,'v');
const scalar=(s:string)=>parseComplex(s,'s');
const zero=([r,i]:ZComplex)=>r===0n&&i===0n;
const asC=([r,i]:ZComplex)=>q.c(Number(r),Number(i));

test('worked linear combination and basis in C²',()=>{
  const u=vec('1,i'), v=vec('0,1');
  assert.deepEqual(combination(u,v,scalar('i'),scalar('2')),vec('i,1'));
  assert.deepEqual(spanData(u,v),{det:[1n,0n],dimension:2,relation:null});
});

test('the ordered basis example reconstructs every column with coefficients x and y-ix',()=>{
  const u=vec('1,i'),v=vec('0,1'),rand=q.rng(65);
  for(let k=0;k<100;k++){
    const x:ZComplex=[BigInt(Math.floor(rand()*17)-8),BigInt(Math.floor(rand()*17)-8)];
    const y:ZComplex=[BigInt(Math.floor(rand()*17)-8),BigInt(Math.floor(rand()*17)-8)];
    const b:ZComplex=[y[0]+x[1],y[1]-x[0]];
    assert.deepEqual(combination(u,v,x,b),[x,y]);
  }
});

test('myth: distinct nonzero vectors can be dependent; zero span has dimension zero',()=>{
  const u=vec('1,i'), v=vec('2,2i'), z=vec('0,0');
  assert.deepEqual(combination(u,v,scalar('2'),scalar('-1')),z);
  assert.equal(spanData(u,v).dimension,1);
  assert.equal(spanData(z,z).dimension,0);
  assert.equal(spanData(u,z).dimension,1);
  assert.equal(spanData(z,v).dimension,1);
  // Over C, multiplication by i is an allowed coefficient.
  assert.deepEqual(combination(vec('1,0'),vec('i,0'),scalar('i'),scalar('-1')),z);
});

test('random small Gaussian vectors: span dimension agrees with independent Gram determinant; observed relation annihilates both columns',()=>{
  const rng=q.rng(81);
  const next=():ZComplex=>[BigInt(Math.floor(rng()*7)-3),BigInt(Math.floor(rng()*7)-3)];
  for(let k=0;k<400;k++){
    const u=[next(),next()], v=k%3===0?u.map(z=>[-z[1],z[0]] as const):[next(),next()];
    const {dimension,relation}=spanData(u,v);
    const U=u.map(asC),V=v.map(asC);
    const nU=q.norm2(U),nV=q.norm2(V),g=nU*nV-q.abs2(q.inner(U,V));
    const expected=g>0?2:nU+nV>0?1:0;
    assert.equal(dimension,expected);
    if(relation){
      assert.ok(!relation.every(zero));
      assert.ok(combination(u,v,...relation).every(zero));
    }else assert.equal(dimension,2);
    const a=next(),b=next(), out=combination(u,v,a,b);
    const M=[[U[0],V[0]],[U[1],V[1]]];
    assert.deepEqual(out.map(asC),q.matVec(M,[asC(a),asC(b)]));
  }
});

test('calculator validates length and whole-number complex input and computes large integers exactly',()=>{
  const d=defaults(mathLab);
  assert.equal(runMathLab(mathLab,d)[0].value,'[i, 1]ᵀ');
  assert.equal(runMathLab(mathLab,{...d,v:'2,2i'})[2].value,'1');
  assert.throws(()=>runMathLab(mathLab,{...d,u:'1'}),/exactly two/);
  assert.throws(()=>runMathLab(mathLab,{...d,a:'1.2'}),/whole-number/);
  const k=999999999n;
  assert.deepEqual(combination([[k,k],[k,0n]],[[0n,0n],[0n,0n]],[k,k],[0n,0n]),[[0n,2n*k*k],[k*k,k*k]]);
});

test('guess agrees with the independently calculated starting example', () => {
  assert.equal(guess.choices[guess.answer], "2");
});
