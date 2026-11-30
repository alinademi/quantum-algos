import test from 'node:test';
import assert from 'node:assert/strict';
import { X,Y,Z,I,apply1,basis,add,scale,sub,normalize,norm2,inner,abs2,type State,type Matrix } from '../quantum.ts';
import { checkError,errorTypes,patch,mathLab,guess,type Pattern } from './surface-code.ts';
import { defaults,runMathLab,InputError } from './math-lab.ts';

// Independent construction: apply products of one-wire Pauli matrices to exact
// codewords obtained by orthogonal projection, not parity of bit-mask overlap.
const checks=['XXIXXIIII','IIIIXXIXX','IXXIIIIII','IIIIIIXXI','IZZIZZIII','IIIZZIZZI','ZIIZIIIII','IIIIIZIIZ'];
const matrices:Record<string,Matrix>={X,Y,Z,I};
function apply(word:string,state:State) {
  let out=state;
  for(let q=0;q<9;q++) if(word[q]!=='I') out=apply1(out,matrices[word[q]],q);
  return out;
}
function codeword(index:number) {
  let state=basis(9,index);
  for(const g of checks) {
    const next=apply(g,state);
    state=state.map((v,i)=>scale(add(v,next[i]),0.5));
  }
  return normalize(state);
}
const u=codeword(0);
const v=apply('IXIIXIIXI',u);
const tolerance=1e-10;
const near=(a:number,b:number)=>assert.ok(Math.abs(a-b)<tolerance,a+' != '+b);
function codeClass(word:string) {
  const eu=apply(word,u),ev=apply(word,v);
  const a=inner(u,eu), b=inner(u,ev), c_=inner(v,eu), d=inner(v,ev);
  if(abs2(b)>tolerance||abs2(c_)>tolerance||abs2(sub(a,d))>tolerance) return 'Undetected logical error';
  return abs2(a)<tolerance?'Detected by a check':'Harmless on the code';
}
function actualChecks(word:string) {
  const states=[apply(word,u),apply(word,v)];
  return checks.map(g=>{
    const eig=states.map(s=>inner(s,apply(g,s)));
    near(eig[0].im,0);near(eig[1].im,0);
    near(Math.abs(eig[0].re),1);near(eig[0].re,eig[1].re);
    return eig[0].re<0?1:0;
  });
}
const chosen={
  none:'IIIIIIIII',center:'IIIIFIIII',left:'IIIFIIIII',pair:'IIIFFIIII',row:'IIIFFFIII',
  column:'IFIIFIIFI',xSquare:'FFIFFIIII',zSquare:'IFFIFFIII',all:'FFFFFFFFF',
} as const;

test('nine-wire common +1 space and independent logical operators',()=>{
  for(const state of [u,v]) {
    near(norm2(state),1);
    for(const g of checks) near(norm2(apply(g,state).map((z,i)=>sub(z,state[i]))),0);
  }
  near(abs2(inner(u,v)),0);
  // All Z-consistent computational labels are partitioned into 2 orbits of
  // size 16 under the X checks. Projection gives one independent state per orbit.
  let compatible=0;
  for(let index=0;index<512;index++) {
    const s=basis(9,index);
    if(checks.slice(4).every(g=>inner(s,apply(g,s)).re===1)) compatible++;
  }
  const support=u.filter(z=>abs2(z)>tolerance).length;
  assert.equal(compatible,32); assert.equal(support,16);
  assert.equal(v.filter(z=>abs2(z)>tolerance).length,support);
  assert.equal(patch.n,9); assert.equal(2**patch.k,compatible/support);
  const logicalX='IXIIXIIXI',logicalZ='IIIZZZIII';
  near(norm2(apply(logicalX,u).map((z,i)=>sub(z,v[i]))),0);
  near(norm2(apply(logicalZ,u).map((z,i)=>sub(z,u[i]))),0);
  near(norm2(apply(logicalZ,v).map((z,i)=>add(z,v[i]))),0);
});

test('every lab selection compared to matrix check eigenvalues and code-space action',()=>{
  for(const type of errorTypes) for(const pattern of Object.keys(chosen) as Pattern[]) {
    const word=chosen[pattern].replaceAll('F',type);
    const bits=actualChecks(word);
    const r=checkError(type,pattern);
    assert.equal(r.error,word);
    assert.equal(r.weight,word.replaceAll('I','').length);
    assert.deepEqual(r.xBits,bits.slice(0,4));assert.deepEqual(r.zBits,bits.slice(4));
    assert.equal(r.classification,codeClass(word));
    const rows=Object.fromEntries(runMathLab(mathLab,{type,pattern}).map(x=>[x.label,x.value]));
    assert.equal(rows['Error string q0 through q8'],word);
    assert.equal(rows['X-check syndrome'],bits.slice(0,4).join(''));
    assert.equal(rows['Z-check syndrome'],bits.slice(4).join(''));
    assert.equal(rows['Total changed check bits'],String(bits.filter(Boolean).length));
    assert.equal(rows['Effect'],codeClass(word));
    assert.equal(rows['Code [[n,k,d]] (data only)'],'[[9,1,3]]');
  }
});

test('all Pauli errors of weight one or two have no harmful code-space action; weight three logical X and Z',()=>{
  function word(sites:number[],types:string[]) {
    return Array.from({length:9},(_,q)=>types[sites.indexOf(q)]??'I').join('');
  }
  for(let a=0;a<9;a++) for(const first of errorTypes) {
    assert.equal(codeClass(word([a],[first])),'Detected by a check');
    for(let b=a+1;b<9;b++) for(const second of errorTypes) {
      assert.notEqual(codeClass(word([a,b],[first,second])),'Undetected logical error');
    }
  }
  assert.equal(codeClass('IIIZZZIII'),'Undetected logical error');
  assert.equal(codeClass('IXIIXIIXI'),'Undetected logical error');
  assert.equal(patch.dx,3);assert.equal(patch.dz,3);
});

test('guess and reader input errors',()=>{
  assert.equal(guess.choices[guess.answer],'2');
  for(const bad of [{...defaults(mathLab),pattern:'q10'},{...defaults(mathLab),type:'I'},{type:'X'},{...defaults(mathLab),extra:'0'}])
    assert.throws(()=>runMathLab(mathLab,bad),InputError);
  assert.throws(()=>checkError('Q' as 'X','row'),InputError);
  assert.throws(()=>checkError('Z','constructor' as Pattern),InputError);
});
