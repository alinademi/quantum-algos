import test from 'node:test';
import assert from 'node:assert/strict';
import { guess, lab } from './analog-simulation.ts';

test('guess matches the independent starting example', () => {
  const J=1, delta=2;
  const expected=J**2/(J**2+delta**2/4);
  const [a,b='1']=guess.choices[guess.answer].split('/');
  assert.equal(+a/+b,expected);
  for(const hopping of [0,0.5,1,2])for(const detuning of [0,1,2,4]){
    const denom=hopping**2+detuning**2/4;
    const rows=lab.run({J:String(hopping),delta:String(detuning),t:'1'})[0].rows!;
    assert.ok(Math.abs(Number(rows.find(r=>r.label==='Maximum possible transfer')!.value)-(denom?hopping**2/denom:0))<5e-7);
  }
});
