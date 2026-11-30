import test from 'node:test';
import assert from 'node:assert/strict';
import { c, norm2, abs2, sub, mul, matVec, matMul, dagger, I, scale, probs, type C } from '../quantum.ts';
import { g, gadd, gmul, multiply, type GMatrix } from './conjugate-transpose.ts';
import { toNumeric } from './spectral-theorem.ts';
import { parseSvdMatrix, svd2, svdTolerance } from './svd-polar.ts';
import { guess, matrixNorms, mathLab } from './matrix-norms.ts';

const get=(s:string)=>parseSvdMatrix(s);
const near=(a:number,b:number)=>assert.ok(Math.abs(a-b)<=svdTolerance,`${a} != ${b}`);

test('worked examples: operator norm, trace norm, ordinary trace and rectangular matrices',()=>{
  const a=get('3 0;0 -4'),n=matrixNorms(a);
  assert.equal(n.operator,4);assert.equal(n.trace,7);
  assert.equal(a[0][0].re+a[1][1].re,-1n);
  const row=get('3 4'),col=get('3;4');
  for(const m of [row,col]){
    const p=matrixNorms(m);assert.equal(p.operator,5);assert.equal(p.trace,5);
  }
  for(const text of ['3 0 0;0 4 0','3 0;0 4;0 0']){
    const b=matrixNorms(get(text));assert.equal(b.operator,4);assert.equal(b.trace,7);
  }
  const nilpotent=get('0 2;0 0'),nn=matrixNorms(nilpotent);
  assert.equal(nilpotent[0][0].re+nilpotent[1][1].re,0n);
  assert.equal(nn.operator,2);assert.equal(nn.trace,2);
  const zero=matrixNorms(get('0 0;0 0'));assert.equal(zero.operator,0);assert.equal(zero.trace,0);assert.equal(zero.rank,0);
});

test('independent formula from all two-by-two minors, valid for the bounded rectangular inputs',()=>{
  let seed=338;
  const r=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%31-15;};
  const shapes=[[1,1],[1,3],[3,1],[2,2],[2,3],[3,2]];
  for(const [m,n] of shapes) for(let k=0;k<35;k++){
    const a:GMatrix=Array.from({length:m},()=>Array.from({length:n},()=>g(BigInt(r()),BigInt(r()))));
    const A=toNumeric(a),p=matrixNorms(a);
    const squares=norm2(A.flat());
    // Cauchy–Binet: with at most two singular values, their product squared
    // is the sum of the squared absolute values of all 2x2 minors.
    let minors=0;
    for(let i=0;i<m;i++)for(let j=i+1;j<m;j++)for(let s=0;s<n;s++)for(let t=s+1;t<n;t++)
      minors+=abs2(sub(mul(A[i][s],A[j][t]),mul(A[i][t],A[j][s])));
    near(p.trace*p.trace,squares+2*Math.sqrt(minors));
    near(p.operator*p.operator,(squares+Math.sqrt(Math.max(0,squares*squares-4*minors)))/2);
    assert.ok(p.trace>=p.operator-svdTolerance);
    assert.ok(p.trace<=p.rank*p.operator+svdTolerance);
    // Every tested unit input is stretched by at most the operator norm.
    for(let j=0;j<8;j++){
      let v:C[]=Array.from({length:n},()=>c(r(),r()));
      if(norm2(v)===0)v[0]=c(1);
      const len=Math.sqrt(norm2(v));v=v.map(z=>scale(z,1/len));
      assert.ok(Math.sqrt(norm2(matVec(A,v)))<=p.operator+svdTolerance);
    }
    if(m===2&&n===2){
      const v=svd2(a).v.map(row=>row[0]);
      near(norm2(v),1);near(Math.sqrt(norm2(matVec(A,v))),p.operator);
    }
  }
});

test('norm axioms and invariance under unitary changes of basis',()=>{
  let seed=58;
  const r=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return BigInt(seed%11-5);};
  for(let k=0;k<100;k++){
    const m=k%2+1,n=k%3+1;
    const gen=():GMatrix=>Array.from({length:m},()=>Array.from({length:n},()=>g(r(),r())));
    const a=gen(),b=gen(),p=matrixNorms(a),q=matrixNorms(b);
    const sum=matrixNorms(a.map((row,i)=>row.map((z,j)=>gadd(z,b[i][j]))));
    const scaled=matrixNorms(a.map(row=>row.map(z=>gmul(g(2n,-1n),z))));
    for(const key of ['operator','trace'] as const){
      assert.ok(p[key]>=0);
      assert.equal(p[key]===0,a.every(row=>row.every(z=>z.re===0n&&z.im===0n)));
      near(scaled[key],Math.sqrt(5)*p[key]);
      assert.ok(sum[key]<=p[key]+q[key]+svdTolerance);
    }
    if(m===2&&n===2){
      const u=get('0 1;1 0'),v=get('1 0;0 0,1');
      const changed=matrixNorms(multiply(u,multiply(a,v)));
      near(changed.operator,p.operator);near(changed.trace,p.trace);
    }
  }
});

test('gate and state difference examples; global phase is invisible to pure-state probabilities',()=>{
  const diff=get('2 0;0 2');
  assert.equal(matrixNorms(diff).operator,2);
  const psi=[c(Math.SQRT1_2),c(0,Math.SQRT1_2)];
  assert.deepEqual(probs(psi),probs(psi.map(z=>scale(z,-1))));
  const minusI=I.map(row=>row.map(z=>scale(z,-1)));
  // Agreement on a complex operator basis proves the two linear channels
  // rho -> U rho U† agree on all density matrices, not just measured odds.
  for(let i=0;i<2;i++)for(let j=0;j<2;j++)for(const z of [c(1),c(0,1)]){
    const e=I.map((row,r)=>row.map((_,s)=>r===i&&s===j?z:c(0)));
    const forward=matMul(I,matMul(e,dagger(I)));
    const backward=matMul(minusI,matMul(e,dagger(minusI)));
    for(let r=0;r<2;r++)for(let s=0;s<2;s++)near(abs2(sub(forward[r][s],backward[r][s])),0);
  }
  near(Math.sqrt(norm2(matVec(toNumeric(diff),psi))),2);
  const stateDifference=get('1 0;0 -1');
  assert.equal(matrixNorms(stateDifference).trace,2);
  assert.equal(matrixNorms(stateDifference).trace/2,1);
});

test('lab displays computed norms and supports or rejects shape appropriately',()=>{
  const rows=mathLab.run({a:'3 0;0 -4'});
  assert.equal(rows.find(r=>r.label.startsWith('Operator norm'))!.value,'4');
  assert.equal(rows.find(r=>r.label.startsWith('Trace norm'))!.value,'7');
  assert.equal(rows.find(r=>r.label.startsWith('Ordinary trace'))!.value,'-1');
  const rectangular=mathLab.run({a:'3 4'});
  assert.match(rectangular.find(r=>r.label.startsWith('Ordinary trace'))!.value,/Undefined/);
  assert.equal(rectangular.find(r=>r.label.startsWith('Operator norm'))!.value,'5');
  for(const s of ['','1 2 3;4 5 6;7 8 9','101','2.5'])assert.throws(()=>mathLab.run({a:s}));
});

test('submultiplicativity and accumulated unitary gate error bound',()=>{
  const a=get('1 2;3 4'),b=get('2 i; -i 1');
  assert.ok(matrixNorms(multiply(a,b)).operator<=matrixNorms(a).operator*matrixNorms(b).operator+svdTolerance);
  const gates=['1 0;0 1','0 1;1 0','0 -i;i 0','1 0;0 -1','1 0;0 i'].map(get);
  const diff=(a:GMatrix,b:GMatrix)=>a.map((r,j)=>r.map((z,k)=>g(z.re-b[j][k].re,z.im-b[j][k].im)));
  for(const u1 of gates)for(const u2 of gates)for(const v1 of gates)for(const v2 of gates){
    const actual=matrixNorms(diff(multiply(u2,u1),multiply(v2,v1))).operator;
    const bound=matrixNorms(diff(u1,v1)).operator+matrixNorms(diff(u2,v2)).operator;
    assert.ok(actual<=bound+svdTolerance);
  }
});

test('trace distance equals the optimal two-outcome probability difference',()=>{
  const trace=(m:ReturnType<typeof toNumeric>)=>m.reduce((s,r,j)=>s+r[j].re,0);
  const delta=get('2 1+i;1-i -2'),d=toNumeric(delta);
  const s=Math.sqrt(6); // eigenvalues are ±sqrt(2²+|1+i|²)
  const normalized=d.map(r=>r.map(z=>scale(z,1/s)));
  // rho=(I+D/s)/2 and sigma=(I-D/s)/2 are orthogonal rank-one states.
  const E=normalized.map((r,i)=>r.map((z,j)=>scale(c(z.re+I[i][j].re,z.im),1/2)));
  const sigma=normalized.map((r,i)=>r.map((z,j)=>scale(c(I[i][j].re-z.re,-z.im),1/2)));
  for(const rho of [E,sigma]){
    near(trace(rho),1);
    const square=matMul(rho,rho), adj=dagger(rho);
    // A Hermitian projector with trace one is a density matrix.
    rho.forEach((r,i)=>r.forEach((z,j)=>{near(Math.sqrt(abs2(sub(z,square[i][j]))),0);near(Math.sqrt(abs2(sub(z,adj[i][j]))),0);}));
  }
  const distance=matrixNorms(delta).trace/(2*s);
  near(trace(matMul(E,normalized)),1);
  near(trace(matMul(E,normalized)),distance);
  near(distance,1);
  near(trace(matMul(E,E)),1);
  near(trace(matMul(E,sigma)),0);
  near(trace(matMul(E,E))-trace(matMul(E,sigma)),distance);
  for(let k=0;k<50;k++){
    const theta=k*Math.PI/49, phi=2*k*Math.PI/49;
    const v=[c(Math.cos(theta/2)),c(Math.sin(theta/2)*Math.cos(phi),Math.sin(theta/2)*Math.sin(phi))];
    const e=v.map(x=>v.map(y=>mul(x,c(y.re,-y.im))));
    const p=trace(matMul(e,E)),q=trace(matMul(e,sigma));
    assert.ok(p>=-svdTolerance&&p<=1+svdTolerance);
    assert.ok(q>=-svdTolerance&&q<=1+svdTolerance);
    near(p-q,trace(matMul(e,normalized)));
    assert.ok(Math.abs(p-q)<=distance+svdTolerance);
  }
});

test('guess agrees with the independently calculated starting example', () => {
  assert.equal(guess.choices[guess.answer], "4");
});
