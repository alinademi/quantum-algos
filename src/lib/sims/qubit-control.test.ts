import test from 'node:test';
import assert from 'node:assert/strict';
import { X, Y, Z, RZ, RY, abs2, matMul, dagger, matVec, inner, ket0, norm2, type State, type Matrix } from '../quantum.ts';
import { drivePulse, mathLab, guess, type Shape } from './qubit-control.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const near = (a: number, b: number, tol = 1e-10) => assert.ok(Math.abs(a - b) < tol, a + ' != ' + b);
const envelopes: Record<Shape, [number, number]> = {
  flat: [1,1], rising: [0.5,1.5], falling: [1.5,0.5],
};

// Independent state-vector calculation: diagonalize each segment's Pauli
// Hamiltonian by rotating the Z axis to its eigenaxis, evolve in that basis,
// then rotate back. Unlike the production lab, no Bloch Rodrigues formula.
function independent(shape: Shape, length: number, phase: number, delta: number) {
  let state = ket0();
  const dt = Math.PI * length / 2;
  for (const omega of envelopes[shape]) {
    const axisBasis = matMul(RZ(phase * Math.PI / 180), RY(Math.atan2(omega, delta)));
    const u = matMul(matMul(axisBasis, RZ(Math.sqrt(omega ** 2 + delta ** 2) * dt)), dagger(axisBasis));
    state = matVec(u, state);
  }
  return state;
}
const expectation = (s: State, m: Matrix) => {
  const result = inner(s, matVec(m,s));
  near(result.im, 0);
  return result.re;
};

test('every 288 lab setting checked against independent state-vector evolution', () => {
  for (const shape of Object.keys(envelopes) as Shape[]) for (const length of [0,0.25,0.5,1,1.5,2])
    for (const phase of [0,90,180,270]) for (const delta of [-1,0,0.5,1]) {
      const s = independent(shape, length, phase, delta);
      near(norm2(s), 1);
      const r = drivePulse(shape, length, phase, delta);
      near(r.x,expectation(s,X)); near(r.y,expectation(s,Y)); near(r.z,expectation(s,Z));
      near(r.p0,abs2(s[0])); near(r.p1,abs2(s[1]));
      near(r.p0+r.p1,1); near(r.x**2+r.y**2+r.z**2,1);
      assert.ok(r.p0 >= 0 && r.p0 <= 1 && r.p1 >= 0 && r.p1 <= 1);
      const rows=Object.fromEntries(runMathLab(mathLab, {shape, length:String(length), phase:String(phase), detuning:String(delta)}).map(x=>[x.label,x.value]));
      const displayed=(label:string)=>{
        assert.match(rows[label],/^≈ /);
        return Number(rows[label].slice(2));
      };
      near(displayed('Transverse pulse area (radians)'), Math.PI * length, 1e-9);
      near(displayed('Final Bloch x'),expectation(s,X),1e-9);
      near(displayed('Final Bloch y'),expectation(s,Y),1e-9);
      near(displayed('Final Bloch z'),expectation(s,Z),1e-9);
      near(displayed('Ideal chance of 0'),abs2(s[0]),1e-9);
      near(displayed('Ideal chance of 1'),abs2(s[1]),1e-9);
    }
});

test('resonant pulse area equivalence, phase axes, Rabi oscillation and detuned flat-pulse bound', () => {
  for (const length of [0,0.25,0.5,1,1.5,2]) for (const phase of [0,90,180,270]) {
    const f=drivePulse('flat',length,phase,0);
    near(f.p1,Math.sin(Math.PI*length/2)**2);
    for (const shape of ['rising','falling'] as const) {
      const other=drivePulse(shape,length,phase,0);
      near(other.x,f.x); near(other.y,f.y); near(other.z,f.z);
    }
    for (const delta of [-1,0.5,1]) {
      const off=drivePulse('flat',length,phase,delta);
      const expected=Math.sin(Math.sqrt(1+delta**2)*Math.PI*length/2)**2/(1+delta**2);
      near(off.p1,expected);
      assert.ok(off.p1 <= 1/(1+delta**2) + 1e-10);
    }
  }
  const x=drivePulse('flat',0.5,0,0), y=drivePulse('flat',0.5,90,0);
  near(x.x,0);near(x.y,-1);near(x.z,0);
  near(y.x,1);near(y.y,0);near(y.z,0);
  near(drivePulse('flat',1,0,0).p1,1);near(drivePulse('flat',2,0,0).p1,0);
  const flat=drivePulse('flat',1,0,1), rising=drivePulse('rising',1,0,1);
  near(flat.area,rising.area);
  assert.ok(Math.abs(flat.p1-rising.p1)>0.01);
});

test('guess and malformed reader inputs', () => {
  assert.equal(guess.choices[guess.answer],'1/2');
  const start=defaults(mathLab);
  const invalidValues: Record<string, string>[] = [{...start,shape:'constructor'},{...start,length:'-0.5'},{...start,phase:'NaN'},{...start,detuning:'Infinity'},{...start,extra:'0'},{shape:'flat',length:'1'}];
  for (const bad of invalidValues)
    assert.throws(()=>runMathLab(mathLab,bad),InputError);
  assert.throws(()=>mathLab.run({...start,length:''}),InputError);
  assert.throws(()=>drivePulse('invalid' as Shape,1,0,0),InputError);
  assert.throws(()=>drivePulse('flat',NaN,0,0),InputError);
});
