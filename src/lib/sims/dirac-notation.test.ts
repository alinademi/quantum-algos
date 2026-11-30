import assert from 'node:assert/strict';
import test from 'node:test';
import { c, dagger, ket0, ket1, plus, norm2, inner } from '../quantum.ts';
import { guess, bra, diracReadout, mathLab } from './dirac-notation.ts';
import { type ZComplex } from './vectors.ts';

test('basis kets and plus ket in text: exact symbolic normalization and independent reference amplitudes',()=>{
  const zero=[[1n,0n],[0n,0n]] as const,one=[[0n,0n],[1n,0n]] as const;
  assert.equal(diracReadout(zero).ket,'[1, 0]ᵀ');
  assert.equal(diracReadout(one).ket,'[0, 1]ᵀ');
  const numeric=(v:readonly ZComplex[])=>v.map(([a,b])=>c(Number(a),Number(b)));
  assert.deepEqual(numeric(zero),ket0());
  assert.deepEqual(numeric(one),ket1());
  const base=[[1n,0n],[1n,0n]] as const;
  const r=diracReadout(base);
  assert.equal(r.norm2,2n);
  assert.equal(r.normalizedKet,'[1, 1]ᵀ / √2');
  assert.equal(r.normalizedBra,'[1, 1] / √2');
  assert.equal(r.expansion,'(1)|0⟩ + (1)|1⟩');
  for(const [j,x] of numeric(base).entries()) assert.ok(Math.abs(x.re/Math.sqrt(2)-plus()[j].re)<=1e-12);
});

test('complex text example: bra changes signs, not just shape',()=>{
  const r=diracReadout([[1n,0n],[0n,1n]]);
  assert.equal(r.ket,'[1, i]ᵀ');
  assert.equal(r.bra,'[1, -i]');
  assert.equal(r.norm2,2n);
  assert.equal(r.normalizedKet,'[1, i]ᵀ / √2');
  assert.equal(r.normalizedBra,'[1, -i] / √2');
  const expected=[{label:'Ket |v⟩ (column)',value:'[1, i]ᵀ'},{label:'Bra ⟨v| (row)',value:'[1, -i]'}];
  for(const row of expected) assert.ok(mathLab.run({a:'1',b:'i'}).some(x=>x.label===row.label&&x.value===row.value));
});

test('conjugate rows agree with independent matrix construction, including random complex kets',()=>{
  let state=381;
  const r=()=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return BigInt(state%13-6);};
  for(let k=0;k<50;k++){
    const v:ZComplex[]=[[r(),r()],[r(),r()]];
    const q=v.map(([a,b])=>c(Number(a),Number(b)));
    const expected=dagger(q.map(x=>[x]))[0].map(x=>[BigInt(x.re),BigInt(x.im)]);
    assert.deepEqual(bra(v),expected);
    assert.deepEqual(bra(bra(v)),v);
    const out=diracReadout(v);
    assert.equal(out.norm2,BigInt(norm2(q)));
    if(out.norm2>0n){
      const divisor=Math.sqrt(Number(out.norm2));
      const psi=q.map(x=>c(x.re/divisor,x.im/divisor));
      const overlap=inner(psi,psi);
      assert.ok(Math.abs(overlap.re-1)<=1e-12 && Math.abs(overlap.im)<=1e-12);
    }
  }
});

test('zero vector and malformed input are handled',()=>{
  const zero=diracReadout([[0n,0n],[0n,0n]]);
  assert.equal(zero.norm2,0n);
  assert.equal(zero.normalizedKet,null);
  assert.equal(zero.normalizedBra,null);
  assert.match(mathLab.run({a:'0',b:'0'}).at(-2)!.value,/zero vector/);
  assert.throws(()=>diracReadout([[0n,0n]]),/two entries/);
  assert.throws(()=>mathLab.run({a:'1',b:'what?'}),/whole-number coordinates/);
});

test('compound radical denotes a single denominator in both exact readouts',()=>{
  // Squared norm = 1+9+1+1 = 12; the denominator is the product 2√3.
  const rows=mathLab.run({a:'1+3i',b:'1+i'});
  assert.equal(rows.find(row=>row.label==='Squared length (exact)')?.value,'12');
  assert.equal(rows.find(row=>row.label==='Normalized ket |ψ⟩')?.value,'[1 + 3i, 1 + i]ᵀ / (2√3)');
  assert.equal(rows.find(row=>row.label==='Normalized bra ⟨ψ|')?.value,'[1 - 3i, 1 - i] / (2√3)');
});

test('guess agrees with the independently calculated starting example', () => {
  assert.equal(guess.choices[guess.answer], "2");
});
