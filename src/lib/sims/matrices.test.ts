import assert from 'node:assert/strict';
import test from 'node:test';
import { c, matMul, matVec } from '../quantum.ts';
import { guess, matrixVector, matrixMultiply, transpose, identity, determinant2, inverse2, parseMatrix2, mathLab, type IntMatrix, type Fraction } from './matrices.ts';

test('all worked examples, including order of products and singular matrix counterexample',()=>{
  const a=parseMatrix2('1,1;0,1','A'),b=parseMatrix2('1,0;1,1','B'),v=[2n,3n];
  assert.deepEqual(matrixVector(a,v),[5n,3n]);
  assert.deepEqual(matrixMultiply(a,b),[[2n,1n],[1n,1n]]);
  assert.deepEqual(matrixMultiply(b,a),[[1n,1n],[1n,2n]]);
  assert.notDeepEqual(matrixMultiply(a,b),matrixMultiply(b,a));
  assert.deepEqual(transpose(a),[[1n,0n],[1n,1n]]);
  assert.deepEqual(identity(2),[[1n,0n],[0n,1n]]);
  assert.deepEqual(matrixVector(identity(2),v),v);
  assert.equal(determinant2(a),1n);
  assert.deepEqual(inverse2(a),[[{numerator:1n,denominator:1n},{numerator:-1n,denominator:1n}],[{numerator:0n,denominator:1n},{numerator:1n,denominator:1n}]]);
  assert.deepEqual(matrixVector([[1n,-1n],[0n,1n]],matrixVector(a,v)),v);
  const singular=[[1n,1n],[1n,1n]];
  assert.deepEqual(matrixVector(singular,[1n,-1n]),[0n,0n]);
  assert.equal(determinant2(singular),0n);
  assert.equal(inverse2(singular),null);
  assert.equal(mathLab.run({a:'1,1;0,1',b:'1,0;1,1',v:'2,3'}).at(-1)?.value,'[[1, -1]; [0, 1]]');
});

test('products, transpose and identities agree with an independent construction over random rectangular shapes',()=>{
  let state=7123;
  const r=()=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return BigInt(state%17-8);};
  const matrix=(m:number,n:number)=>Array.from({length:m},()=>Array.from({length:n},r));
  const numeric=(m:IntMatrix)=>m.map(row=>row.map(x=>c(Number(x))));
  for(let m=1;m<=4;m++)for(let n=1;n<=4;n++)for(let p=1;p<=4;p++){
    const a=matrix(m,n),b=matrix(n,p),v=Array.from({length:n},r);
    assert.deepEqual(matrixMultiply(a,b),matMul(numeric(a),numeric(b)).map(row=>row.map(x=>BigInt(x.re))));
    assert.deepEqual(matrixVector(a,v),matVec(numeric(a),v.map(x=>c(Number(x)))).map(x=>BigInt(x.re)));
    assert.deepEqual(transpose(transpose(a)),a);
    assert.deepEqual(transpose(matrixMultiply(a,b)),matrixMultiply(transpose(b),transpose(a)));
    assert.deepEqual(matrixMultiply(identity(m),a),a);
    assert.deepEqual(matrixMultiply(a,identity(n)),a);
  }
});

test('inverse entries are exact rational numbers; both products give identity independently',()=>{
  const matrices=[[[2n,0n],[0n,3n]],[[0n,2n],[3n,0n]],[[999999999n,999999998n],[999999998n,999999997n]]];
  for(let a=-2n;a<=2n;a++)for(let b=-2n;b<=2n;b++)for(let c=-2n;c<=2n;c++)for(let d=-2n;d<=2n;d++) matrices.push([[a,b],[c,d]]);
  const component=(a:bigint,x:Fraction,b:bigint,y:Fraction,want:bigint)=>{
    assert.ok(x.denominator>0n&&y.denominator>0n);
    assert.equal(a*x.numerator*y.denominator+b*y.numerator*x.denominator,want*x.denominator*y.denominator);
  };
  for(const a of matrices){
    const inv=inverse2(a);
    if(!inv){
      // Separate column-dependence check: 2D parallelogram area vanishes exactly.
      assert.equal(a[0][0]*a[1][1],a[0][1]*a[1][0]);
      continue;
    }
    for(let i=0;i<2;i++)for(let j=0;j<2;j++){
      const want=i===j?1n:0n;
      component(a[i][0],inv[0][j],a[i][1],inv[1][j],want);
      component(a[0][j],inv[i][0],a[1][j],inv[i][1],want);
    }
  }
  assert.equal(mathLab.run({a:'2,0;0,3',b:'1,0;1,1',v:'2,3'}).at(-1)?.value,'[[1/2, 0]; [0, 1/3]]');
  assert.match(mathLab.run({a:'1,1;1,1',b:'1,0;1,1',v:'2,3'}).at(-1)!.value,/No inverse/);
});

test('shape, number and input errors; rectangular products require compatible dimensions',()=>{
  assert.throws(()=>matrixMultiply([[1n,2n]],[[1n,2n]]),/columns/);
  assert.throws(()=>matrixVector([[1n,2n]],[1n]),/columns/);
  assert.throws(()=>inverse2([[1n,2n]]),/2 by 2/);
  assert.throws(()=>transpose([[1n],[2n,3n]]),/equal row lengths/);
  assert.throws(()=>parseMatrix2('1,2;3','A'),/2 by 2/);
  assert.throws(()=>parseMatrix2('1,2.5;3,4','A'),/whole number/);
  assert.throws(()=>mathLab.run({a:'1,2;3,4',b:'1,2;3,4',v:'3'}),/two whole numbers/);
});

test('guess agrees with the independently calculated starting example', () => {
  assert.equal(guess.choices[guess.answer], "[5, 3]ᵀ");
});
