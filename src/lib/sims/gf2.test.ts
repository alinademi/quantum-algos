import test from 'node:test';
import assert from 'node:assert/strict';
import { guess, parseSystem, solveGF2, mathLab } from './gf2.ts';
import type { Bit } from './gf2.ts';
import { defaults,runMathLab } from './math-lab.ts';
import * as q from '../quantum.ts';

const bits=(i:number,n:number):Bit[]=>n===0?[]:i.toString(2).padStart(n,'0').split('').map(Number) as Bit[];
const text=(v:Bit[])=>v.join('');
function satisfies(A:Bit[][],b:Bit[],x:Bit[]):boolean{
  // Independently multiply and sum over integers, then reduce modulo 2.
  return A.every((r,i)=>r.reduce<number>((sum,c,j)=>sum+c*x[j],0)%2===b[i]);
}
function verify(A:Bit[][],b:Bit[]){
  const n=A[0].length,m=A.length,result=solveGF2(A,b);
  const brute=Array.from({length:2**n},(_,i)=>bits(i,n)).filter(x=>satisfies(A,b,x)).map(text).sort();
  // Enumerate the span of the original rows independently to recover rank.
  const span=new Set<string>();
  for(let mask=0;mask<2**m;mask++){
    const selected=bits(mask,m);
    span.add(Array.from({length:n},(_,j)=>A.reduce((sum,row,i)=>sum+selected[i]*row[j],0)%2).join(''));
  }
  assert.equal(BigInt(span.size),2n**BigInt(result.pivots.length));
  assert.equal(result.count,BigInt(brute.length));
  const reducedBrute=Array.from({length:2**n},(_,i)=>bits(i,n)).filter(x=>satisfies(result.reduced.map(row=>row.slice(0,n)),result.reduced.map(row=>row[n]),x)).map(text).sort();
  assert.deepEqual(reducedBrute,brute);
  // Every nonzero augmented row has a leading 1 strictly to the right of
  // the previous row's pivot, and each pivot column is otherwise zero.
  let previous=-1,zero=false;
  result.reduced.forEach((row,i)=>{
    const col=row.findIndex(v=>v===1);
    if(col===-1){zero=true;return;}
    assert.ok(!zero&&col>previous);
    previous=col;
    assert.ok(result.reduced.every((r,j)=>j===i||r[col]===0));
  });
  // Separate enumeration verifies that the affine basis spans every solution exactly once.
  if(result.particular===null){assert.equal(brute.length,0);return;}
  const x0=result.particular;
  const family:string[]=[];
  for(let mask=0;mask<2**result.kernel.length;mask++){
    const selected=bits(mask,result.kernel.length);
    const v=x0.map((x,j)=>(x+result.kernel.reduce((sum,row,i)=>sum+selected[i]*row[j],0))%2 as Bit);
    family.push(text(v));
  }
  assert.deepEqual(family.sort(),brute);
}
test('worked elimination and duplicate, contradictory, Simon systems',()=>{
  const {a,b}=parseSystem('110;101','10');
  const r=solveGF2(a,b);
  assert.deepEqual(r.reduced,[[1,0,1,0],[0,1,1,1]]);
  assert.equal(text(r.particular!),'010');assert.deepEqual(r.kernel.map(text),['111']);
  assert.ok(satisfies(a,b,[1,0,1]));
  assert.equal(r.pivots.length,2);assert.equal(r.count,2n);
  verify(a,b);
  const repeated=parseSystem('11;11','00');
  verify(repeated.a,repeated.b);assert.equal(solveGF2(repeated.a,repeated.b).count,2n);
  assert.ok(satisfies(repeated.a,repeated.b,[0,0]));assert.ok(satisfies(repeated.a,repeated.b,[1,1]));
  const contradictory=parseSystem('11;11','01');
  verify(contradictory.a,contradictory.b);assert.equal(solveGF2(contradictory.a,contradictory.b).particular,null);
  const simon=parseSystem('110;011','00');
  verify(simon.a,simon.b);
  const sr=solveGF2(simon.a,simon.b);
  assert.equal(sr.count,2n);assert.deepEqual(sr.kernel.map(text),['111']);
  const fewer=parseSystem('110','0');assert.equal(solveGF2(fewer.a,fewer.b).count,4n);
  // The sum of identical bit rows cancels, not the integer sum.
  assert.equal((1+1)%2,0);assert.equal((0+1)%2,1);
});
test('all systems up to 3 by 3, checked by exhaustive independent enumeration',()=>{
  for(let m=1;m<=3;m++)for(let n=1;n<=3;n++)for(let k=0;k<2**(m*(n+1));k++){
    const all=bits(k,m*(n+1)),A=Array.from({length:m},(_,i)=>all.slice(i*n,(i+1)*n)),b=all.slice(m*n);
    verify(A,b);
  }
});
test('lab settings and input boundaries',()=>{
  const rows=runMathLab(mathLab,defaults(mathLab));
  assert.ok(rows.some(r=>r.label==='Every solution'&&r.value==='010 XOR any subset of the listed basis vectors'));
  assert.ok(runMathLab(mathLab,{rows:'0',right:'1'}).some(r=>r.value.startsWith('None:')));
  assert.ok(runMathLab(mathLab,{rows:'1',right:'0'}).some(r=>r.label==='Unique solution'&&r.value==='0'));
  const zero='0'.repeat(12);
  assert.equal(runMathLab(mathLab,{rows:zero,right:'0'}).find(r=>r.label==='Number of solutions')?.value,'4096');
  for(const [rows,right] of [['','0'],['01;1','01'],['01;10','0'],['ab','0'],['01','2'],['0'.repeat(13),'0']])
    assert.throws(()=>runMathLab(mathLab,{rows,right}));
});

test('stabilizer X and Z bit products are XOR, up to a separately tracked phase',()=>{
  const pauli=[q.I,q.Z,q.X,q.Y]; // index is x,z bits
  const phases=[q.c(1),q.c(-1),q.c(0,1),q.c(0,-1)];
  for(let a=0;a<4;a++)for(let b=0;b<4;b++){
    const actual=q.matMul(pauli[a],pauli[b]),expected=pauli[a^b];
    assert.ok(phases.some(p=>actual.every((row,i)=>row.every((z,j)=>{
      const v=q.mul(p,expected[i][j]);
      return v.re===z.re&&v.im===z.im;
    }))));
  }
});

test('guess agrees with the independently calculated starting example', () => {
  assert.equal(guess.choices[guess.answer], "2");
});
