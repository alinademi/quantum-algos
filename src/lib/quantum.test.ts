import test from 'node:test';
import assert from 'node:assert/strict';
import * as q from './quantum.ts';

const close = (a: number, b: number, eps = 1e-12) => assert.ok(Math.abs(a - b) < eps, `${a} != ${b}`);
const closeState = (a: q.State, b: q.State) => a.forEach((x, i) => { close(x.re, b[i].re); close(x.im, b[i].im); });

test('Born rule: H|0> gives 50/50 and probabilities sum to 1', () => {
  const p = q.probs(q.matVec(q.H, q.ket0()));
  close(p[0], 0.5); close(p[1], 0.5);
  close(p.reduce((a, b) => a + b), 1);
});

test('gates are unitary', () => {
  for (const u of [q.X, q.Y, q.Z, q.H, q.S, q.T, q.RX(0.7), q.RY(1.1), q.RZ(-2.3), q.P(0.4)]) {
    const m = q.matMul(q.dagger(u), u);
    close(m[0][0].re, 1); close(m[1][1].re, 1); close(q.abs(m[0][1]), 0); close(q.abs(m[1][0]), 0);
  }
});

test('HH = I and HZH = X', () => {
  closeState(q.matVec(q.H, q.matVec(q.H, q.ket1())), q.ket1());
  const hzh = q.matMul(q.H, q.matMul(q.Z, q.H));
  hzh.forEach((row, i) => row.forEach((x, j) => { close(x.re, q.X[i][j].re); close(x.im, 0); }));
});

test('RY(theta)|0> gives P(1) = sin^2(theta/2)', () => {
  for (const t of [0, 0.3, 1, Math.PI / 2, 2.5, Math.PI]) close(q.probs(q.matVec(q.RY(t), q.ket0()))[1], Math.sin(t / 2) ** 2);
});

test('Bloch vectors of the six cardinal states', () => {
  const v = (s: q.State) => q.bloch(s).map((x) => Math.round(x * 1e9) / 1e9 + 0);
  assert.deepEqual(v(q.ket0()), [0, 0, 1]);
  assert.deepEqual(v(q.ket1()), [0, 0, -1]);
  assert.deepEqual(v(q.plus()), [1, 0, 0]);
  assert.deepEqual(v(q.minus()), [-1, 0, 0]);
  assert.deepEqual(v(q.matVec(q.S, q.plus())), [0, 1, 0]);
  assert.deepEqual(v(q.fromBloch(Math.PI / 2, Math.PI / 2)), [0, 1, 0]);
});

test('global phase does not change probabilities or the Bloch vector', () => {
  const s = q.fromBloch(1.2, 0.5), t = s.map((a) => q.mul(q.expi(0.9), a));
  q.probs(s).forEach((p, i) => close(p, q.probs(t)[i]));
  q.bloch(s).forEach((x, i) => close(x, q.bloch(t)[i]));
});

test('qubit order: apply1 on qubit 0 flips the left bit', () => {
  closeState(q.apply1(q.basis(2, 0), q.X, 0), q.basis(2, 0b10));
  closeState(q.apply1(q.basis(2, 0), q.X, 1), q.basis(2, 0b01));
});

test('H then CNOT makes the Bell state (|00> + |11>)/sqrt2', () => {
  const s = q.cnot(q.apply1(q.basis(2, 0), q.H, 0), 0, 1);
  const p = q.probs(s);
  close(p[0], 0.5); close(p[3], 0.5); close(p[1], 0); close(p[2], 0);
});

test('tensor matches apply1 on product states', () => {
  closeState(q.tensor(q.plus(), q.ket1()), q.apply1(q.apply1(q.basis(2, 0), q.H, 0), q.X, 1));
});

test('measuring one qubit of a Bell pair fixes the other', () => {
  const bellState = q.cnot(q.apply1(q.basis(2, 0), q.H, 0), 0, 1);
  const r = q.rng(7);
  for (let k = 0; k < 50; k++) {
    const m = q.measureQubit(bellState, 0, r);
    close(q.probOne(m.state, 1), m.result);
  }
});

test('sampling converges to the Born probabilities', () => {
  const p = [0.2, 0.8], n = 200000, counts = q.sample(p, n, q.rng(42));
  close(counts[1] / n, 0.8, 0.005);
});

test('seeded rng repeats and stays in [0, 1)', () => {
  const a = q.rng(3), b = q.rng(3);
  for (let k = 0; k < 1000; k++) { const x = a(); assert.equal(x, b()); assert.ok(x >= 0 && x < 1); }
});

test('inner product and normalize', () => {
  close(q.abs2(q.inner(q.plus(), q.minus())), 0);
  close(q.norm2(q.normalize([q.c(3), q.c(0, 4)])), 1);
});

test('draw never returns a zero-chance outcome, even when chances sum a hair under 1', () => {
  const p = [0.5, 0.5 - 1e-12, 0];
  assert.equal(q.draw(p, () => 0.9999999999999), 1);
  assert.equal(q.draw([0, 1], () => 0), 1);
  for (let k = 0; k < 2000; k++) assert.notEqual(q.draw([0.3, 0, 0.7 - 1e-13], Math.random), 1);
});

test('measureQubit never picks a branch with no amplitude, even when the norm is a hair under 1', () => {
  const s = q.normalize([q.c(0), q.c(0), q.c(1), q.c(1)]);
  for (const u of [0, 0.5, 1 - Number.EPSILON / 2]) assert.equal(q.measureQubit(s, 0, () => u).result, 1);
  assert.equal(q.measureQubit(q.basis(2, 0), 0, () => 1 - Number.EPSILON / 2).result, 0);
  assert.throws(() => q.measureQubit([q.c(0), q.c(0)], 0, () => 0.5));
});

test('basis rejects invalid qubit counts and indices', () => {
  for (const [n, i] of [[-1,0],[1.5,0],[2,-1],[2,4],[2,0.5],[2,NaN]]) assert.throws(() => q.basis(n,i));
  assert.deepEqual(q.basis(0,0), [q.c(1)]);
});

test('apply1 and controlled reject invalid states, matrices and wires', () => {
  const s = q.basis(2,0);
  for (const wire of [-1,2,0.5,NaN]) {
    assert.throws(() => q.apply1(s,q.X,wire));
    assert.throws(() => q.controlled(s,q.X,[wire],1));
  }
  for (const controls of [[0],[1,1],[0,1]]) assert.throws(() => q.controlled(s,q.X,controls,0));
  assert.throws(() => q.controlled(q.ket0(),q.X,[0],0));
  assert.throws(() => q.apply1(s,q.X,0,3));
  for (const invalid of [[],[q.c(1),q.c(0),q.c(0)],[q.c(0),q.c(0)],[q.c(NaN),q.c(0)]]) {
    assert.throws(() => q.apply1(invalid,q.X,0));
    assert.throws(() => q.controlled(invalid,q.X,[],0));
  }
  assert.throws(() => q.apply1(s,[[q.c(1)]],0));
  assert.throws(() => q.apply1(s,[[q.c(1),q.c(0)],[q.c(0),q.c(Infinity)]],0));
});

test('draw rejects invalid probability distributions and random draws', () => {
  for (const p of [[],[0,0],[-0.1,1.1],[1.01,0],[NaN,1],[0.2,0.2],[0.8,0.8]]) assert.throws(() => q.draw(p,()=>0));
  for (const u of [-0.1,1,NaN]) assert.throws(() => q.draw([0.5,0.5],()=>u));
});

test('draw accepts and clamps only tiny probability roundoff', () => {
  for (const u of [0, 0.5, 1 - Number.EPSILON / 2]) {
    assert.equal(q.draw([1.0000000000000002, 0], () => u), 0);
    assert.equal(q.draw([-1e-12, 1+1e-12], () => u), 1);
  }
  assert.equal(q.draw([0.5+1e-16, 0.5-1e-16], () => 0.5), 0);
  assert.equal(q.draw([0.5+1e-16, 0.5-1e-16], () => 0.75), 1);
  for (const p of [[-2e-12,1+2e-12], [0.5,0.5+2e-10]]) assert.throws(() => q.draw(p, () => 0.5), RangeError);
});

test('probOne and measureQubit reject invalid wires and dimensions', () => {
  const s = q.basis(2,0);
  for (const wire of [-1,2,0.5,NaN,Infinity]) {
    assert.throws(() => q.probOne(s,wire), RangeError);
    assert.throws(() => q.measureQubit(s,wire,()=>0.5), RangeError);
  }
  assert.throws(() => q.probOne(s,0,3), RangeError);
  assert.throws(() => q.measureQubit(s,0,()=>0.5,3), RangeError);
});

test('linear algebra rejects mismatched dimensions but permits rectangular maps', () => {
  assert.throws(() => q.inner([q.c(1)], [q.c(1),q.c(7)]), RangeError);
  assert.throws(() => q.inner([q.c(1),q.c(7)], [q.c(1)]), RangeError);
  assert.throws(() => q.matVec(q.I,[q.c(1),q.c(0),q.c(7)]), RangeError);
  assert.throws(() => q.matVec([[q.c(1),q.c(2)], [q.c(3)]], [q.c(1),q.c(1)]), RangeError);
  assert.throws(() => q.matMul([[q.c(1)]],q.I), RangeError);
  assert.throws(() => q.matMul(q.I,[[q.c(1),q.c(2)],[q.c(3)]]), RangeError);
  assert.deepEqual(q.matVec([[q.c(1),q.c(2)]],[q.c(3),q.c(4)]),[q.c(11)]);
  assert.deepEqual(q.matMul([[q.c(3),q.c(4)]],[[q.c(1)],[q.c(2)]]),[[q.c(11)]]);
});

test('measurement rejects invalid draws and nonfinite vectors; finite unnormalized vectors sample relative weights', () => {
  for (const u of [-0.1,1,NaN,Infinity]) {
    assert.throws(() => q.measureQubit(q.plus(),0,()=>u), RangeError);
    assert.throws(() => q.measureQubit(q.ket0(),0,()=>u), RangeError);
  }
  for (const s of [[q.c(Infinity),q.c(0)],[q.c(NaN),q.c(0)]]) {
    assert.throws(() => q.measureQubit(s,0,()=>0.5), RangeError);
    assert.throws(() => q.normalize(s), RangeError);
  }
  const s=[q.c(1),q.c(2)];
  assert.equal(q.measureQubit(s,0,()=>0.79).result,1);
  assert.equal(q.measureQubit(s,0,()=>0.81).result,0);
  close(q.norm2(q.measureQubit(s,0,()=>0.79).state),1);
});

test('sample requires a nonnegative integer number of shots', () => {
  for (const n of [-1,1.5,NaN,Number.MAX_SAFE_INTEGER+1]) assert.throws(()=>q.sample([1],n,()=>0),RangeError);
  assert.deepEqual(q.sample([0,1],0,()=>{throw Error('no draw');}),[0,0]);
  assert.deepEqual(q.sample([0,1],2,()=>0.5),[0,2]);
});

test('exact cardinal and diagonal phases retain structural zeros and equal magnitudes', () => {
  const a = Math.SQRT1_2;
  const expected = [[1,0],[a,a],[0,1],[-a,a],[-1,0],[-a,-a],[0,-1],[a,-a]];
  for (let k=-16;k<=16;k++) {
    const [re,im] = expected[((k%8)+8)%8];
    assert.deepEqual(q.expi(k*(Math.PI/4)), q.c(re,im));
  }
  assert.deepEqual(q.expi(Math.PI),q.c(-1));
  assert.deepEqual(q.fromBloch(Math.PI,Math.PI/2),[q.c(0),q.c(0,1)]);
  assert.deepEqual(q.fromBloch(Math.PI/2,Math.PI/2),[q.c(a),q.c(0,a)]);
  const near=q.expi(Math.PI+1e-12);
  assert.notEqual(near.im,0);
  assert.ok(Math.abs(near.im)<2e-12);
  assert.equal(q.draw([1e-32,1],()=>0),0);
  // Large floating angles no longer carry exact octant information.
  for (const k of [1e15, Number.MAX_SAFE_INTEGER, -1e15]) {
    const t=k*Math.PI/4;
    assert.deepEqual(q.expi(t),q.c(Math.cos(t),Math.sin(t)));
  }
});
