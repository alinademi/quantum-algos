import assert from 'node:assert/strict';
import test from 'node:test';
import { c, add, mul, norm2 } from '../quantum.ts';
import { guess, parseInteger, parseVector, parseComplex, vectorAdd, vectorScale, lengthSquared, sqrtExact, columnText, mathLab, type ZComplex } from './vectors.ts';

test('text example: add, scale, length and negative myth counterexample', () => {
  const v = parseVector('3,4', 'v'), w = parseVector('1,2', 'w');
  assert.equal(columnText(v), '[3, 4]ᵀ');
  assert.deepEqual(vectorAdd(v,w), [[4n,0n],[6n,0n]]);
  assert.deepEqual(vectorScale([2n,0n],v), [[6n,0n],[8n,0n]]);
  assert.equal(lengthSquared(v), 25n);
  assert.equal(sqrtExact(lengthSquared(v)), '5');
  assert.equal(sqrtExact(lengthSquared(vectorScale([2n,0n],v))), '10');
  assert.equal(sqrtExact(lengthSquared(parseVector('-3,-4','v'))), '5');
  assert.notDeepEqual(v,parseVector('-3,-4','v'));
  assert.equal(sqrtExact(lengthSquared(parseVector('0,0','v'))), '0');
  assert.equal(mathLab.run({v:'3,4',w:'1,2',s:'2'}).at(-1)?.value, '10');
});

test('complex vector operations agree exactly with an independent finite complex implementation', () => {
  let seed=123;
  const draw=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return BigInt(seed%19-9);};
  const z=():ZComplex=>[draw(),draw()];
  const toC=(x:ZComplex)=>c(Number(x[0]),Number(x[1]));
  const toZ=(x:{re:number;im:number}):ZComplex=>[BigInt(x.re),BigInt(x.im)];
  for(let k=0;k<50;k++){
    const v=[z(),z(),z()], w=[z(),z(),z()], s=z();
    assert.deepEqual(vectorAdd(v,w),v.map((x,j)=>toZ(add(toC(x),toC(w[j])))));
    const sv=vectorScale(s,v);
    assert.deepEqual(sv,v.map(x=>toZ(mul(toC(s),toC(x)))));
    assert.equal(lengthSquared(v),BigInt(norm2(v.map(toC))));
    if(lengthSquared(v)>0n){
      const denominator=Math.sqrt(Number(lengthSquared(v)));
      const normalized=v.map(x=>c(Number(x[0])/denominator,Number(x[1])/denominator));
      assert.ok(Math.abs(norm2(normalized)-1)<1e-12); // floating verification only
    }
    assert.equal(lengthSquared(sv),BigInt(norm2([toC(s)]))*lengthSquared(v));
    assert.deepEqual(vectorScale([0n,0n],v),[[0n,0n],[0n,0n],[0n,0n]]);
  }
});

test('exact roots, parsing and lab bounds',()=>{
  assert.equal(sqrtExact(2n),'√2');
  assert.equal(sqrtExact(81n),'9');
  assert.equal(sqrtExact(999999999n**2n),'999999999');
  assert.deepEqual(parseComplex('3 - 2i','z'),[3n,-2n]);
  assert.deepEqual(parseComplex('i','z'),[0n,1n]);
  assert.deepEqual(parseComplex('-i','z'),[0n,-1n]);
  assert.equal(parseInteger('-12','x'),-12n);
  for(const s of ['', '2.5','1 2', '1e2','5i+3','1000000000']) assert.throws(()=>parseComplex(s,'z'));
  assert.throws(()=>parseInteger('2.5','x'));
  assert.throws(()=>parseVector('1,2,3,4,5,6,7','v'));
  assert.throws(()=>mathLab.run({v:'1,2',w:'3',s:'0'}),/same number/);
  assert.equal(mathLab.run({v:'i,0',w:'0,1',s:'-i'}).find(x=>x.label==='s v (column)')?.value,'[1, 0]ᵀ');
});

test('guess agrees with the independently calculated starting example', () => {
  assert.equal(guess.choices[guess.answer], "10");
});
