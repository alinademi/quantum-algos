import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { classify, codes, distance, families, type Code } from './code-distance.ts';
import { inspectStabilizer } from './stabilizers.ts';

// Independent GF(2) symplectic quotient: bit masks for X and Z components.
// A scalar phase is deliberately a separate coordinate, not a data-qubit error.
type Pauli = { x:number; z:number; phase:number };
const mask = (s:string,phase=0):Pauli => ({
  x:[...s].reduce((v,p,i)=>v|(+('XY'.includes(p))<<i),0),
  z:[...s].reduce((v,p,i)=>v|(+('ZY'.includes(p))<<i),0),
  phase,
});
const popcount=(x:number)=>{let n=0;for(;x;x>>>=1)n+=x&1;return n;};
const weight=(p:Pauli)=>popcount(p.x|p.z);
const dot=(p:Pauli,q:Pauli)=>popcount((p.x&q.z)^(p.z&q.x))&1;
const key=(p:Pauli,n:number)=>p.x|(p.z<<n);
function oracle(generators:readonly string[]) {
  const n=generators[0].length, gs=generators.map(s=>mask(s));
  let group=new Set([0]);
  for(const g of gs)group=new Set([...group,...[...group].map(x=>x^key(g,n))]);
  const type=(p:Pauli)=>gs.some(g=>dot(g,p))?'detected':group.has(key(p,n))?'harmless':'logical';
  const minimum=(family:'any'|'X'|'Z'='any')=>{
    let d=Infinity;
    for(let x=0;x<1<<n;x++)for(let z=0;z<1<<n;z++){
      if((family==='X'&&z)||(family==='Z'&&x))continue;
      const p={x,z,phase:0};
      if(type(p)==='logical')d=Math.min(d,weight(p));
    }
    return d;
  };
  return {n, group, type, minimum};
}
test('physical-vs-logical lesson explicitly excludes proportional stabilizers and scalar phase',()=>{
  const lesson=readFileSync(new URL('../../content/stops/physical-vs-logical.mdx',import.meta.url),'utf8');
  assert.match(lesson,/not proportional to any element of the stabilizer group/);
  assert.match(lesson,/scalar phase/);
  assert.match(lesson,/k>0/);
});
test('all four scalar phases are harmless, and a signed stabilizer is harmless up to phase',()=>{
  const ref=oracle(['XX','ZZ']);
  for(const phase of [0,1,2,3]){
    assert.equal(weight(mask('II',phase)),0);
    assert.equal(ref.type(mask('II',phase)),'harmless');
    assert.equal(ref.type(mask('YY',phase)),'harmless');
  }
  // Actual signed group contains -YY, not +YY, but the error YY is still harmless.
  const bell=inspectStabilizer(2,['+XX','+ZZ'],'YY');
  assert(bell.group.includes('−YY'));
  assert(!bell.group.includes('+YY'));
  assert.match(bell.classification,/Harmless/);
  assert.equal(ref.minimum(),Infinity); // k=0: no nontrivial logical Pauli
});
test('phase-free code-distance lab agrees with all independent symplectic classifications',()=>{
  for(const code of Object.keys(codes) as Code[]){
    const ref=oracle(codes[code]),n=ref.n;
    assert.equal(n-Math.log2(ref.group.size),1);
    const chars=['I','X','Z','Y'];
    for(let x=0;x<1<<n;x++)for(let z=0;z<1<<n;z++){
      const s=Array.from({length:n},(_,i)=>chars[((x>>i)&1)|(((z>>i)&1)<<1)]).join('');
      for(const phase of [0,1,2,3])assert.equal(ref.type({x,z,phase}),classify(code,s));
    }
    for(const family of families){
      const actual=distance(code,family);
      assert.equal(actual.any.d,ref.minimum());
      assert.equal(actual.family.d,ref.minimum(family));
      assert.equal(ref.type(mask(actual.family.witness)),'logical');
    }
  }
});
test('Shor code has eight independent checks and phase-free distance 3, never 0',()=>{
  const ref=oracle(['ZZIIIIIII','IZZIIIIII','IIIZZIIII','IIIIZZIII','IIIIIIZZI','IIIIIIIZZ','XXXXXXIII','IIIXXXXXX']);
  assert.equal(ref.group.size,256);
  assert.equal(ref.n-Math.log2(ref.group.size),1);
  assert.equal(ref.minimum(),3);
  for(const phase of [0,1,2,3]){
    assert.equal(ref.type(mask('IIIIIIIII',phase)),'harmless');
    assert.equal(ref.type(mask('ZIIZIIZII',phase)),'logical');
  }
  assert.equal(weight(mask('ZIIZIIZII')),3);
});
