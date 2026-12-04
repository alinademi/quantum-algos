import test from 'node:test';
import assert from 'node:assert/strict';
import { guess, basisChange, mathLab, type RationalMatrix } from './linear-maps.ts';
import { parseMatrix2, type IntMatrix, fraction, matrixVector, matrixMultiply } from './matrices.ts';
import { defaults, runMathLab } from './math-lab.ts';

const M=(s:string)=>parseMatrix2(s,'M');
const F=(n:bigint,d=1n)=>fraction(n,d);
const col=(x:bigint,y:bigint)=>[[F(x)],[F(y)]];
const A=M('2,0;0,1'),P=M('1,1;0,1'),Q=M('1,0;0,2'),x=[3n,2n];

test('all worked coordinate and map examples, same and mixed bases',()=>{
  const r=basisChange(A,P,Q,x);
  assert.deepEqual(r.xNew,col(1n,2n));
  assert.deepEqual(r.xReconstructed,col(3n,2n));
  assert.deepEqual(r.yOld,col(6n,2n));
  assert.deepEqual(r.aP,[[F(2n),F(1n)],[F(0n),F(1n)]]);
  assert.deepEqual(r.yP,col(4n,2n));
  assert.deepEqual(r.yPFromNew,col(4n,2n));
  assert.deepEqual(r.aQP,[[F(2n),F(2n)],[F(0n),F(1n,2n)]]);
  assert.deepEqual(r.yQ,col(6n,1n));
  assert.deepEqual(r.yQFromNew,col(6n,1n));
  assert.deepEqual(r.yReconstructed,col(6n,2n));
  assert.deepEqual(matrixVector(P,[1n,2n]),x);
  assert.deepEqual(matrixVector(P,[4n,2n]),[6n,2n]);
  assert.deepEqual(matrixVector(Q,[6n,1n]),[6n,2n]);
});

test('singular basis and affine translation counterexamples; transpose is not an inverse',()=>{
  const bad=M('1,2;0,0');
  assert.deepEqual(matrixVector(bad,[2n,0n]),[2n,0n]);
  assert.deepEqual(matrixVector(bad,[0n,1n]),[2n,0n]);
  assert.equal(bad[1][0],0n);
  assert.equal(bad[1][1],0n); // impossible to represent a nonzero second coordinate
  assert.throws(()=>basisChange(A,bad,Q,x),/input basis P is singular/);
  assert.throws(()=>basisChange(A,P,bad,x),/output basis Q is singular/);
  const translate=(t:bigint)=>t+1n;
  assert.equal(translate(0n),1n);
  assert.notEqual(translate(2n*0n),2n*translate(0n));
  const transposed=M('1,0;1,1');
  assert.notDeepEqual(matrixMultiply(P,transposed),M('1,0;0,1'));
});

function checkReconstruct(b:IntMatrix,c:RationalMatrix,w:IntMatrix) {
  // Independently multiply by a common denominator per column; integer products.
  for(let j=0;j<c[0].length;j++){
    const den=c.reduce((d,row)=>d*row[j].denominator,1n);
    const numer=c.map(row=>row[j].numerator*(den/row[j].denominator));
    const actual=matrixVector(b,numer);
    assert.deepEqual(actual,w.map(row=>row[j]*den));
  }
}

test('seeded exact independent reconstruction of matrices and vectors, including non-unit determinant',()=>{
  let seed=19;
  const next=()=>{seed=(seed*101+37)%10007;return BigInt(seed%15-7);};
  const gen=()=>[[next(),next()],[next(),next()]];
  const det=(m:IntMatrix)=>m[0][0]*m[1][1]-m[0][1]*m[1][0];
  const invertible=()=>{let a=gen();while(det(a)===0n)a=gen();return a;};
  for(let k=0;k<120;k++){
    const a=gen(),p=invertible(),q=invertible(),v=[next(),next()];
    const r=basisChange(a,p,q,v),y=matrixVector(a,v);
    checkReconstruct(p,r.aP,matrixMultiply(a,p));
    checkReconstruct(q,r.aQP,matrixMultiply(a,p));
    checkReconstruct(p,r.xNew,v.map(t=>[t]));
    checkReconstruct(p,r.yP,y.map(t=>[t]));
    checkReconstruct(q,r.yQ,y.map(t=>[t]));
    assert.deepEqual(r.yPFromNew,r.yP);
    assert.deepEqual(r.yQFromNew,r.yQ);
    const b=basisChange(a,p,p,v);
    assert.deepEqual(b.aP,b.aQP);
    assert.deepEqual(b.yP,b.yQ);
    const u=[next(),next()],alpha=next(),beta=next();
    const au=matrixVector(a,u);
    assert.deepEqual(matrixVector(a,u.map((t,i)=>alpha*t+beta*v[i])),au.map((t,i)=>alpha*t+beta*y[i]));
    assert.deepEqual(matrixVector(a,[0n,0n]),[0n,0n]);
    // Standard coordinate matrix columns are the basis images.
    assert.deepEqual(matrixVector(a,[1n,0n]),a.map(r=>r[0]));
    assert.deepEqual(matrixVector(a,[0n,1n]),a.map(r=>r[1]));
  }
});

test('singular map is allowed, zero vector, rational outputs and all lab defaults',()=>{
  const identity=M('1,0;0,1'),zero=M('0,0;0,0');
  const r=basisChange(zero,P,Q,x);
  assert.deepEqual(r.yQ,col(0n,0n));
  assert.deepEqual(r.aQP,[[F(0n),F(0n)],[F(0n),F(0n)]]);
  assert.deepEqual(basisChange(identity,Q,Q,[1n,1n]).xNew,[[F(1n)],[F(1n,2n)]]);
  const rows=runMathLab(mathLab,defaults(mathLab)).map(r=>r.value);
  assert.deepEqual(rows,['[1, 2]ᵀ','[3, 2]ᵀ','[6, 2]ᵀ','[[2, 1]; [0, 1]]','[4, 2]ᵀ','[4, 2]ᵀ','[[2, 2]; [0, 1/2]]','[6, 1]ᵀ','[6, 1]ᵀ','[6, 2]ᵀ']);
  const invalidValues: Record<string, string>[] = [{p:'1,2;0,0'}, {q:'1,2;0,0'}, {x:'2'}, {x:'1.2,3'}, {a:'1,2,3;0,0,0'}];
  for (const bad of invalidValues)
    assert.throws(()=>runMathLab(mathLab,{...defaults(mathLab),...bad}));
});

test('guess agrees with the independently calculated starting example', () => {
  assert.equal(guess.choices[guess.answer], "[1, 2]ᵀ");
});
