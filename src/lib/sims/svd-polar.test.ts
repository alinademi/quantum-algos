import test from 'node:test';
import assert from 'node:assert/strict';
import { c, add, sub, scale, mul, conj, tensor, norm2, abs, matMul, matVec, dagger, I, X, type Matrix, type State } from '../quantum.ts';
import { g, type GMatrix } from './conjugate-transpose.ts';
import { toNumeric, matrixGap, scaleMatrix } from './spectral-theorem.ts';
import { guess, singularValues, svd2, parseSvdMatrix, svdTolerance, mathLab } from './svd-polar.ts';

const near=(a:number,b:number)=>assert.ok(Math.abs(a-b)<=svdTolerance,`${a} != ${b}`);
const close=(a:Matrix,b:Matrix)=>assert.ok(matrixGap(a,b)<=svdTolerance,JSON.stringify({a,b}));
const get=(s:string)=>parseSvdMatrix(s);
const zero=scaleMatrix(c(0),I);
const column=(a:Matrix,j:number)=>a.map(row=>row[j]);
const diag=(a:number,b:number):Matrix=>[[c(a),c(0)],[c(0),c(b)]];

test('text example: defective N has singular values 2 and 0 and canonical polar factors',()=>{
  const a=get('0 2;0 0'),n=toNumeric(a),s=svd2(a);
  close(matMul(n,n),zero); // nonzero N²=0, so all its eigenvalues are zero.
  assert.deepEqual(s.values,[2,0]);assert.equal(s.rank,1);
  close(matMul(I,matMul(diag(2,0),X)),n);
  close(s.p,diag(0,2));
  close(s.w,[[c(0),c(1)],[c(0),c(0)]]);
  close(matMul(s.w,s.p),n);
  // Two different unitary extensions agree on the support of P.
  close(matMul(X,s.p),n);
  const other=[[c(0),c(1)],[c(-1),c(0)]];
  close(matMul(other,s.p),n);close(matMul(dagger(other),other),I);
  assert.ok(matrixGap(other,X)>svdTolerance);
});

test('zero, repeated and nearly singular values; rectangular support for singular values',()=>{
  const zeroS=svd2(get('0 0;0 0'));
  assert.deepEqual(zeroS.values,[0,0]);assert.equal(zeroS.rank,0);
  close(zeroS.p,zero);close(zeroS.w,zero);
  const repeated=svd2(get('0 1;1 0'));
  assert.deepEqual(repeated.values,[1,1]);assert.equal(repeated.rank,2);
  close(matMul(repeated.w,repeated.p),X);
  const nearSingular=svd2(get('100 99;99 98'));
  near(nearSingular.values[0]*nearSingular.values[1],1);
  assert.ok(nearSingular.values[1]>0);
  assert.deepEqual(singularValues(get('3 4')),[5]);
  assert.deepEqual(singularValues(get('3;4')),[5]);
  assert.deepEqual(singularValues(get('3 0 0;0 4 0')),[4,3]);
});

test('independent SVD and polar identities across random complex inputs',()=>{
  let seed=1971;
  const r=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return BigInt(seed%201-100);};
  for(let k=0;k<240;k++){
    const z=()=>g(r(),r());
    const a:GMatrix=k%10===0?[[z(),g(0n)],[z(),g(0n)]]:[[z(),z()],[z(),z()]];
    const n=toNumeric(a), ah=dagger(n), s=svd2(a), uh=dagger(s.u), vh=dagger(s.v);
    close(matMul(uh,s.u),I);close(matMul(vh,s.v),I);
    close(matMul(s.u,matMul(s.sigma,vh)),n);
    close(matMul(matMul(ah,n),s.v),matMul(s.v,matMul(s.sigma,s.sigma)));
    const flat=n.flat(), d=sub(mul(n[0][0],n[1][1]),mul(n[0][1],n[1][0]));
    near(s.values[0]**2+s.values[1]**2,norm2(flat));near(s.values[0]*s.values[1],abs(d));
    assert.ok(s.values[0]>=s.values[1]&&s.values[1]>=0);
    assert.equal(s.rank,abs(d)>0?2:norm2(flat)>0?1:0);
    for(let j=0;j<2;j++){
      const av=matVec(n,column(s.v,j)),want=column(s.u,j).map(x=>scale(x,s.values[j]));
      av.forEach((x,i)=>near(abs(sub(x,want[i])),0));
    }
    close(dagger(s.p),s.p);close(matMul(s.p,s.p),matMul(ah,n));
    close(matMul(s.w,s.p),n);
    const support=matMul(dagger(s.w),s.w);
    close(support,dagger(support));close(matMul(support,support),support);
    close(matMul(support,s.p),s.p);
    if(s.rank===2)close(support,I);
    for(const v of [[c(1),c(0)],[c(0),c(1)],[c(1,2),c(-3,4)]]){
      const pv=matVec(s.p,v), q=v.reduce((total,x,i)=>add(total,mul(conj(x),pv[i])),c(0));
      assert.ok(q.re>=-svdTolerance);near(q.im,0);
    }
  }
});

test('complex Schmidt coefficient construction uses the conjugate right singular vectors',()=>{
  const a=get('1 0,1;2,1 -1'),n=toNumeric(a),s=svd2(a);
  const magnitude=Math.sqrt(norm2(n.flat()));
  let psi:State=n.flat().map(()=>c(0));
  for(let j=0;j<2;j++){
    const term=tensor(column(s.u,j),column(s.v,j).map(conj));
    psi=psi.map((x,i)=>add(x,scale(term[i],s.values[j]/magnitude)));
  }
  psi.forEach((x,i)=>near(abs(sub(x,scale(n.flat()[i],1/magnitude))),0));
  near(norm2(psi),1);near(s.values.reduce((total,x)=>total+(x/magnitude)**2,0),1);
});

test('invalid inputs; lab returns the actual matrix products',()=>{
  for(const text of ['','1 2 3;4 5 6;7 8 9','101 0;0 1','1.5 0;0 1'])assert.throws(()=>parseSvdMatrix(text));
  assert.throws(()=>svd2(get('3 4')),/2 by 2/);
  const rows=mathLab.run({a:'0 2;0 0'});
  assert.equal(rows.find(x=>x.label.startsWith('Rank'))!.value,'1');
  assert.equal(rows.find(x=>x.label==='UΣV† (approx.)')!.value,'[0, 2] [0, 0]');
  assert.equal(rows.find(x=>x.label==='WP (approx.)')!.value,'[0, 2] [0, 0]');
});

test('guess agrees with the independently calculated starting example', () => {
  assert.equal(guess.choices[guess.answer], "2, 0");
});
