import test from 'node:test';
import assert from 'node:assert/strict';
import { c, X, Y, Z, I, kron, matVec, inner, add, mul, sub, scale, norm2, normalize, abs2, type State, type Matrix } from '../quantum.ts';
import { codes, distance, classify, weight, guess, mathLab, families, type Code } from './code-distance.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

// Independent check: make the common +1 space with explicit matrices and inspect PEP on an orthonormal basis.
const matrices={I,X,Y,Z};
function matrix(word:string):Matrix {
  return [...word].map(x=>matrices[x as keyof typeof matrices]).reduce(kron);
}
function codeBasis(gens:readonly string[]):State[] {
  const gs=gens.map(matrix), dim=gs[0].length;
  const basis:State[]=[];
  for(let i=0;i<dim;i++) {
    let v=Array.from({length:dim},(_,j)=>c(i===j?1:0));
    for(const g of gs) {
      const gv=matVec(g,v);
      v=v.map((z,j)=>scale(add(z,gv[j]),0.5));
    }
    for(const b of basis) {
      const dot=inner(b,v);
      v=v.map((z,j)=>sub(z,mul(b[j],dot)));
    }
    if(norm2(v)>1e-10) basis.push(normalize(v));
  }
  return basis;
}
function near(a:number,b:number) { assert.ok(Math.abs(a-b)<1e-10,`${a} != ${b}`); }
function independentWords(n:number) {
  // Generate tensor products by integer base four, in an order different from the sim.
  return Array.from({length:4**n},(_,i)=>i.toString(4).padStart(n,'0').replace(/[0-3]/g,x=>'IZYX'[Number(x)]));
}
function matrixClass(word:string,basis:State[]) {
  const E=matrix(word), [u,v]=basis, Eu=matVec(E,u), Ev=matVec(E,v);
  const a=inner(u,Eu), b=inner(u,Ev), c_=inner(v,Eu), d=inner(v,Ev);
  if(abs2(b)>1e-20||abs2(c_)>1e-20||abs2(sub(a,d))>1e-20) return 'logical';
  return abs2(a)<1e-20?'detected':'harmless';
}
test('all Pauli strings against direct code-space matrix elements, all lab settings',()=>{
  const expected:Record<Code,number[]>={bit:[1,3,1],phase:[1,1,3],five:[3,5,5]};
  for(const code of ['bit','phase','five'] as const){
    const gens=codes[code], n=gens[0].length, basis=codeBasis(gens);
    assert.equal(basis.length,2);
    for(const u of basis) {
      near(norm2(u),1);
      for(const g of gens) near(norm2(matVec(matrix(g),u).map((z,j)=>sub(z,u[j]))),0);
    }
    near(abs2(inner(basis[0],basis[1])),0);
    const logical:string[]=[];
    for(const word of independentWords(n)){
      const type=matrixClass(word,basis);
      assert.equal(classify(code,word),type,code+' '+word);
      if(type==='logical') logical.push(word);
    }
    for(const [i,family] of families.entries()){
      const eligible=family==='any'?logical:logical.filter(w=>!w.replaceAll('I','').replaceAll(family,''));
      const d=Math.min(...eligible.map(w=>w.replaceAll('I','').length));
      assert.equal(d,expected[code][i]);
      const r=distance(code,family);
      assert.equal(r.n,n);assert.equal(r.k,1);
      assert.equal(r.any.d,expected[code][0]);assert.equal(r.family.d,d);
      assert.ok(eligible.includes(r.family.witness));assert.equal(weight(r.family.witness),d);
      assert.equal(r.family.detect,d-1);assert.equal(r.family.correct,Math.floor((d-1)/2));
      const rows=runMathLab(mathLab,{code,family});
      assert.equal(rows.find(r=>r.label==='Quantum code parameters [[n,k,d]] (all Pauli types)')?.value,`[[${n},1,${expected[code][0]}]]`);
      assert.equal(rows.find(r=>r.label==='Smallest harmful undetected weight in chosen family')?.value,String(d));
      const witness=rows.find(r=>r.label==='Example in chosen family')?.value ?? '';
      assert.ok(eligible.includes(witness));
      assert.equal(witness.replaceAll('I','').length,d);
      const allWitness=rows.find(r=>r.label==='Example of smallest harmful undetected error (all types)')?.value ?? '';
      assert.ok(logical.includes(allWitness));
      assert.equal(allWitness.replaceAll('I','').length,expected[code][0]);
      assert.equal(rows.find(r=>r.label==='Guaranteed detectable or harmless weight in chosen family')?.value,'At most '+(d-1));
      assert.equal(rows.find(r=>r.label==='Guaranteed correctable weight in chosen family')?.value,'At most '+Math.floor((d-1)/2));
    }
  }
});
test('harmless stabilizers, hidden logical errors, and flagged errors',()=>{
  assert.equal(classify('bit','ZZI'),'harmless');
  assert.equal(classify('bit','ZII'),'logical');
  assert.equal(classify('bit','XII'),'detected');
  assert.equal(classify('phase','XII'),'logical');
  assert.equal(classify('phase','ZII'),'detected');
  for(const code of ['bit','phase','five'] as const) assert.equal(classify(code,'I'.repeat(codes[code][0].length)),'harmless');
});
test('guess and reader input errors',()=>{
  assert.equal(guess.choices[guess.answer],'1');
  assert.equal(runMathLab(mathLab,defaults(mathLab)).find(r=>r.label==='Smallest harmful undetected weight in chosen family')?.value,'1');
  for(const input of [{...defaults(mathLab),code:'shor'},{...defaults(mathLab),family:'Y'},{code:'bit'},{...defaults(mathLab),extra:'0'}])
    assert.throws(()=>runMathLab(mathLab,input),InputError);
  assert.throws(()=>classify('bit','IIII'),InputError);
  assert.throws(()=>classify('phase','XX?'),InputError);
});
