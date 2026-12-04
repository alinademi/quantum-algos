import test from 'node:test';
import assert from 'node:assert/strict';
import { c, I, X, Y, Z, kron, matMul, matVec, add, scale, abs2, basis, type Matrix, type State } from '../quantum.ts';
import { inspectStabilizer, stabilizerExample, mathLab, guess, type ErrorChoice, type Preset } from './stabilizers.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const expected:Record<Preset,{n:number;checks:string[];rank:number;dimension:number}>={
  bell:{n:2,checks:['+ZZ','+XX'],rank:2,dimension:1},
  repetition:{n:3,checks:['+ZZI','+IZZ'],rank:2,dimension:2},
  redundant:{n:3,checks:['+ZZI','+IZZ','+ZIZ'],rank:2,dimension:2},
  ghz:{n:3,checks:['+ZZI','+IZZ','+XXX'],rank:3,dimension:1},
  none:{n:3,checks:[],rank:0,dimension:8},
};
const errors:ErrorChoice[]=['I','X0','Y0','Z0','Z0Z1','Xall'];
const matrix=(s:string)=>s.split('').reduce((a,p)=>kron(a,{I,X,Y,Z}[p as 'I'|'X'|'Y'|'Z']),[[c(1)]] as Matrix);
const signed=(s:string)=>matrix(s.slice(1)).map(row=>row.map(z=>scale(z,s[0]==='+'?1:-1)));
const sum=(a:Matrix,b:Matrix)=>a.map((r,i)=>r.map((z,j)=>add(z,b[i][j])));
const factor=(a:Matrix,k:number)=>a.map(r=>r.map(z=>scale(z,k)));
const trace=(a:Matrix)=>a.reduce((s,r,i)=>add(s,r[i]),c(0));
const zero=(a:Matrix)=>a.every(r=>r.every(z=>abs2(z)<1e-20));
const equals=(a:Matrix,b:Matrix)=>zero(sum(a,factor(b,-1)));
function matrixKey(a:Matrix) { return a.map(r=>r.map(z=>[z.re||0,z.im||0].join(',')).join(':')).join(';'); }
function sameState(a:State,b:State){
  a.forEach((z,i)=>{assert.ok(abs2(add(z,scale(b[i],-1)))<1e-20);});
}
const independentWord=(n:number,e:ErrorChoice)=>{
  const two:Record<ErrorChoice,string>={I:'II',X0:'XI',Y0:'YI',Z0:'ZI',Z0Z1:'ZZ',Xall:'XX'};
  return n===2?two[e]:two[e]+(e==='Xall'?'X':'I');
};

test('each preset and Pauli action, against independent tensor Pauli matrices and joint projectors',()=>{
  for(const [preset,p] of Object.entries(expected))for(const error of errors){
    const r=stabilizerExample(preset as Preset,error);
    const id=matrix('I'.repeat(p.n)),gs=p.checks.map(signed);
    const projector=gs.reduce((a,g)=>matMul(a,factor(sum(id,g),1/2)),id);
    assert.ok(equals(matMul(projector,projector),projector));
    assert.equal(trace(projector).re,p.dimension);
    const matrixGroup=new Map([[matrixKey(id),id]]);
    for(const g of gs){
      assert.ok(equals(matMul(g,g),id));
      assert.ok(equals(matMul(g,projector),projector));
      for(const h of gs)assert.ok(equals(matMul(g,h),matMul(h,g)));
      for(const a of [...matrixGroup.values()]){
        const m=matMul(a,g);matrixGroup.set(matrixKey(m),m);
      }
    }
    const groupMatrices=r.group.map(signed);
    assert.equal(new Set(groupMatrices.map(matrixKey)).size,r.group.length);
    assert.deepEqual(new Set(groupMatrices.map(matrixKey)),new Set(matrixGroup.keys()));
    assert.ok(!matrixGroup.has(matrixKey(factor(id,-1))));
    assert.equal(r.rank,p.rank);
    assert.equal(r.group.length,2**p.rank);
    assert.equal(r.dimension,p.dimension);
    assert.equal(r.logicalQubits,Math.log2(p.dimension));
    assert.equal(r.n,p.n);
    assert.equal(r.error,independentWord(p.n,error));
    const e=matrix(independentWord(p.n,error));
    const syndrome=gs.map(g=>equals(matMul(e,g),matMul(g,e))?'0':'1').join('');
    assert.equal(r.syndrome,syndrome);
    const restricted=matMul(matMul(projector,e),projector);
    const identityOnCode=equals(restricted,projector)||equals(restricted,factor(projector,-1));
    const classification=zero(restricted)?'Detected':identityOnCode?'Harmless':'Undetected logical action';
    assert.ok(r.classification.startsWith(classification));
    const rows=runMathLab(mathLab,{preset,error});
    assert.equal(rows.find(x=>x.label==='Start')?.value,'Any state in the common +1 space of the listed checks.');
    assert.equal(rows.find(x=>x.label==='Common +1 space dimension')?.value,String(p.dimension));
    assert.equal(rows.find(x=>x.label==='Independent checks')?.value,String(p.rank));
    assert.equal(rows.find(x=>x.label==='Effect on code space')?.value,r.classification);
  }
});

test('stabilizer state versus code space, including signed products and redundant generators',()=>{
  const h=Math.SQRT1_2;
  const bell=[c(h),c(0),c(0),c(h)];
  const b=stabilizerExample('bell','I');
  assert.deepEqual(new Set(b.group),new Set(['+II','+ZZ','+XX','−YY']));
  for(const g of b.group)sameState(matVec(signed(g.replace('−','-')),bell),bell);
  const ghz=Array.from({length:8},(_,i)=>c(i===0||i===7?h:0));
  for(const g of stabilizerExample('ghz','I').group)sameState(matVec(signed(g.replace('−','-')),ghz),ghz);
  for(const i of [0,7])for(const g of stabilizerExample('repetition','I').group)sameState(matVec(signed(g.replace('−','-')),basis(3,i)),basis(3,i));
  assert.deepEqual(stabilizerExample('repetition','I').group,stabilizerExample('redundant','I').group);
  const minus=inspectStabilizer(1,['-Z'],'Z');
  assert.equal(minus.dimension,1);
  assert.deepEqual(minus.group,['+I','−Z']);
  assert.ok(minus.classification.startsWith('Harmless'));
});

test('GHZ dimension guess and invalid inputs',()=>{
  assert.equal(guess.choices[guess.answer],'1');
  assert.equal(runMathLab(mathLab,defaults(mathLab)).find(r=>r.label==='Common +1 space dimension')?.value,'1');
  assert.throws(()=>inspectStabilizer(1,['+X','+Z'],'I'),InputError);
  assert.throws(()=>inspectStabilizer(1,['+Z','-Z'],'I'),InputError);
  assert.throws(()=>inspectStabilizer(1,['-I'],'I'),InputError);
  assert.throws(()=>inspectStabilizer(3,['+ZZ'],'III'),InputError);
  assert.throws(()=>inspectStabilizer(3,['+ZQI'],'III'),InputError);
  assert.throws(()=>inspectStabilizer(3,['ZZI'],'III'),InputError);
  assert.throws(()=>inspectStabilizer(2,['+ZZ'],'Z'),InputError);
  assert.throws(()=>inspectStabilizer(4,[],'IIII'),InputError);
  const invalidValues: Record<string, string>[] = [{preset:'bad',error:'I'},{preset:'bell',error:'X3'},{preset:'bell'},{...defaults(mathLab),extra:'0'}];
  for (const v of invalidValues)
    assert.throws(()=>runMathLab(mathLab,v),InputError);
});
