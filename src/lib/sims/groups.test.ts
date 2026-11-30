import test from 'node:test';
import assert from 'node:assert/strict';
import {guess, generatedSubgroup,inverse,residueGroup,pauliGroup,pauliMultiply,pauliText,mathLab} from './groups.ts';
import {defaults,runMathLab} from './math-lab.ts';
import * as q from '../quantum.ts';

test('worked clock and unit group examples',()=>{
  const A=residueGroup(6n,'add'),M=residueGroup(8n,'multiply');
  assert.equal(A.identity,0n);
  assert.equal(inverse(A,2n),4n);
  assert.deepEqual(generatedSubgroup(A,1n),A.elements);
  assert.deepEqual(generatedSubgroup(A,2n),[0n,2n,4n]);
  assert.deepEqual(M.elements,[1n,3n,5n,7n]);
  for(const a of M.elements){
    assert.equal(M.combine(a,a),1n);
    assert.equal(inverse(M,a),a);
    assert.equal(generatedSubgroup(M,a).length,a===1n?1:2);
  }
  assert.throws(()=>M.combine(2n,3n),/belong/);
  assert.throws(()=>inverse(M,2n),/element/);
  for(let b=0n;b<8n;b++)assert.notEqual(2n*b%8n,1n);
});

test('all residue group axioms and generated subgroup membership for small moduli',()=>{
  for(let N=1n;N<=12n;N++)for(const op of ['add','multiply'] as const){
    const G=residueGroup(N,op),e=G.identity;
    // Independently construct the group by checking whether an inverse exists.
    const rs=Array.from({length:Number(N)},(_,i)=>BigInt(i));
    const f=(a:bigint,b:bigint)=>op==='add'?(a+b)%N:a*b%N;
    const h=op==='add'?0n:1n%N;
    assert.equal(e,h);
    assert.deepEqual(G.elements,rs.filter(a=>rs.some(b=>f(a,b)===h)));
    for(const a of G.elements){
      assert.equal(G.combine(a,e),a);assert.equal(G.combine(e,a),a);
      const b=inverse(G,a); assert.equal(f(a,b),e);assert.equal(f(b,a),e);
      const H=generatedSubgroup(G,a);
      const actual=Array.from({length:G.elements.length},(_,k)=>op==='add'?BigInt(k)*a%N:a**BigInt(k)%N);
      assert.deepEqual(new Set(H),new Set(actual));
      for(const x of H){
        assert.ok(H.includes(inverse(G,x)));
        for(const y of H)assert.ok(H.includes(G.combine(x,y)));
      }
      for(const b of G.elements){
        const p=G.combine(a,b);
        assert.equal(p,f(a,b));assert.ok(G.elements.includes(p));
        assert.equal(p,G.combine(b,a));
        for(const c of G.elements)assert.equal(G.combine(p,c),G.combine(a,G.combine(b,c)));
      }
    }
  }
});

test('exhaustive Pauli products agree with independent complex matrix multiplication',()=>{
  const matrices=[q.I,q.X,q.Y,q.Z];
  const phases=[q.c(1),q.c(0,1),q.c(-1),q.c(0,-1)];
  const matrix=(a:number)=>matrices[a%4].map(row=>row.map(z=>q.mul(phases[Math.floor(a/4)],z)));
  const equal=(a:q.Matrix,b:q.Matrix)=>a.every((row,i)=>row.every((z,j)=>z.re===b[i][j].re&&z.im===b[i][j].im));
  const G=pauliGroup,I=G.identity;
  assert.equal(new Set(G.elements.map(a=>JSON.stringify(matrix(a)))).size,16);
  for(const a of G.elements){
    assert.equal(pauliMultiply(a,I),a);assert.equal(pauliMultiply(I,a),a);
    assert.ok(equal(matrix(inverse(G,a)),q.dagger(matrix(a))));
    const H=generatedSubgroup(G,a);
    let m=q.I;
    for(const x of H){assert.ok(equal(matrix(x),m));m=q.matMul(m,matrix(a));}
    assert.ok(equal(m,q.I));
    for(const x of H){
      assert.ok(H.includes(inverse(G,x)));
      for(const y of H)assert.ok(H.includes(pauliMultiply(x,y)));
    }
    for(const b of G.elements){
      const ab=pauliMultiply(a,b);
      assert.ok(G.elements.includes(ab));
      assert.ok(equal(matrix(ab),q.matMul(matrix(a),matrix(b))));
      for(const c of G.elements)assert.equal(pauliMultiply(ab,c),pauliMultiply(a,pauliMultiply(b,c)));
    }
  }
  assert.equal(pauliText(pauliMultiply(1,2)),'iZ');
  assert.equal(pauliText(pauliMultiply(2,1)),'−iZ');
  assert.deepEqual(generatedSubgroup(G,5).map(pauliText),['I','iX','−I','−iX']);
});

test('calculator examples and rejected memberships or invalid input',()=>{
  const d=defaults(mathLab);
  assert.equal(runMathLab(mathLab,d)[5].value,'{1, 3}');
  assert.match(runMathLab(mathLab,d)[7].value,/^No/);
  assert.equal(runMathLab(mathLab,d)[8].value,'iZ');
  assert.equal(runMathLab(mathLab,d)[9].value,'−iZ');
  const a=runMathLab(mathLab,{...d,N:'6',a:'2',b:'-2',operation:'add'});
  assert.equal(a[5].value,'{0, 2, 4}');assert.match(a[7].value,/^Yes/);
  assert.equal(runMathLab(mathLab,{...d,N:'1'})[0].value,'{0}');
  assert.throws(()=>runMathLab(mathLab,{...d,a:'2'}),/coprime/);
  assert.throws(()=>runMathLab(mathLab,{...d,N:'0'}),/1 to 64/);
  assert.throws(()=>runMathLab(mathLab,{...d,N:'65'}),/1 to 64/);
  assert.throws(()=>pauliMultiply(16,0),/Pauli/);
});

test('guess agrees with the independently calculated starting example', () => {
  assert.equal(guess.choices[guess.answer], "3");
});
