import test from 'node:test';
import assert from 'node:assert/strict';
import { c, X, Y, Z, I, H, RX, RZ, matMul, dagger, kron, type Matrix } from '../quantum.ts';
import { mathLab, guess, twirling, twirl, coherent, power, ptm, unitary, pauliChances, processFidelity, averageInfidelity, axes, angleOptions, layerOptions, type Channel } from './twirling.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const near = (a: number, b: number, tol = 1e-10) => assert.ok(Math.abs(a - b) <= tol, a + ' != ' + b);
const out = (v: Record<string, string>) => Object.fromEntries(runMathLab(mathLab, v).map(r => [r.label, r.value]));
const S2 = Math.SQRT1_2;
const sc = (m: Matrix, k: number): Matrix => m.map(r => r.map(x => c(k * x.re, k * x.im)));
const plus = (a: Matrix, b: Matrix): Matrix => a.map((r, i) => r.map((x, j) => c(x.re + b[i][j].re, x.im + b[i][j].im)));
const sand = (u: Matrix, r: Matrix) => matMul(matMul(u, r), dagger(u));
const paulis = [I, X, Y, Z];
const mixed: Matrix = [[c(0.7), c(0.1, -0.2)], [c(0.1, 0.2), c(0.3)]]; // a valid mixed state with complex coherence
const ket0: Matrix = [[c(1), c(0)], [c(0), c(0)]];
const sameMatrix = (a: Matrix, b: Matrix, tol = 1e-10) => a.forEach((row, i) => row.forEach((x, j) => { near(x.re, b[i][j].re, tol); near(x.im, b[i][j].im, tol); }));

// Independent unitary: cos(t/2) I - i sin(t/2) (nx X + nz Z), built from the Pauli matrices
const rot = (n: number[], t: number): Matrix => plus(sc(I, Math.cos(t / 2)), sc(plus(sc(X, n[0]), sc(Z, n[2])), 0)).map((row, i) => row.map((x, j) => {
  const g = (n[0] * X[i][j].re + n[2] * Z[i][j].re) * Math.sin(t / 2); // the Pauli sum is real for n in the x-z plane
  return c(x.re, -g);
}));
// Independent Bloch rotation (Rodrigues): r' = r cos t + (n x r) sin t + n (n.r)(1 - cos t); matrix column j is the image of axis j
function rodrigues(n: number[], t: number): number[][] {
  const cr = (a: number[], b: number[]) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const cols = [[1, 0, 0], [0, 1, 0], [0, 0, 1]].map(r => {
    const d = n[0] * r[0] + n[1] * r[1] + n[2] * r[2], k = cr(n, r);
    return [0, 1, 2].map(i => r[i] * Math.cos(t) + k[i] * Math.sin(t) + n[i] * d * (1 - Math.cos(t)));
  });
  return [0, 1, 2].map(i => [0, 1, 2].map(j => cols[j][i]));
}

test('the unitary equals the independent construction and the library RX for the X axis, and is unitary', () => {
  for (const ax of axes) for (const t of angleOptions.map(Number)) {
    const u = unitary(ax.n, t);
    sameMatrix(u, rot(ax.n, t));
    sameMatrix(matMul(u, dagger(u)), I);
    if (ax.value === 'x') sameMatrix(u, RX(t));
  }
});

test('Pauli transfer matrix of the coherent gate is the Rodrigues rotation matrix', () => {
  for (const ax of axes) for (const t of angleOptions.map(Number)) {
    const got = ptm(coherent(unitary(ax.n, t))), want = rodrigues(ax.n, t);
    got.forEach((row, i) => row.forEach((x, j) => near(x, want[i][j], 1e-12)));
  }
});

test('the twirl equals the Pauli mixture with chances |tr(PU)/2|^2 on any state', () => {
  for (const ax of axes) for (const t of angleOptions.map(Number)) {
    const u = unitary(ax.n, t);
    const p = paulis.map(P => { const m = matMul(P, u); const re = (m[0][0].re + m[1][1].re) / 2, im = (m[0][0].im + m[1][1].im) / 2; return re * re + im * im; });
    near(p.reduce((a, b) => a + b, 0), 1);
    const want = paulis.reduce((acc, P, k) => plus(acc, sc(sand(P, mixed), p[k])), sc(I, 0));
    sameMatrix(twirl(coherent(u))(mixed), want);
    sameMatrix(twirl(coherent(u))(ket0), paulis.reduce((acc, P, k) => plus(acc, sc(sand(P, ket0), p[k])), sc(I, 0)));
    // closed forms for the lab's two axes
    if (ax.value === 'x') { near(p[1], Math.sin(t / 2) ** 2); near(p[2], 0); near(p[3], 0); }
    else { near(p[1], Math.sin(t / 2) ** 2 / 2); near(p[2], 0); near(p[3], Math.sin(t / 2) ** 2 / 2); }
    near(p[0], Math.cos(t / 2) ** 2);
  }
});

test('twirling keeps the diagonal of the Pauli transfer matrix, removes the rest, and keeps the process fidelity', () => {
  for (const ax of axes) for (const t of angleOptions.map(Number)) {
    const r = ptm(coherent(unitary(ax.n, t))), rt = ptm(twirl(coherent(unitary(ax.n, t))));
    r.forEach((row, i) => row.forEach((x, j) => near(rt[i][j], i === j ? x : 0, 1e-12)));
    near(processFidelity(r), processFidelity(rt), 1e-12);
    near(processFidelity(r), Math.cos(t / 2) ** 2, 1e-12); // |tr U / 2|^2
    near(averageInfidelity(r), (2 / 3) * Math.sin(t / 2) ** 2, 1e-12);
    near(averageInfidelity(r), averageInfidelity(rt), 1e-12);
  }
});

test('twirling an amplitude damping channel gives p_X = p_Y = g/4, p_Z = (2 - g - 2 sqrt(1-g))/4 and loses the non-unital shift', () => {
  for (const g of [0.05, 0.3, 0.8]) {
    const k0: Matrix = [[c(1), c(0)], [c(0), c(Math.sqrt(1 - g))]], k1: Matrix = [[c(0), c(Math.sqrt(g))], [c(0), c(0)]];
    const damp: Channel = rho => plus(sand(k0, rho), sand(k1, rho));
    const tw = twirl(damp);
    const pX = g / 4, pZ = (2 - g - 2 * Math.sqrt(1 - g)) / 4, pI = 1 - 2 * pX - pZ;
    const want = (rho: Matrix) => plus(plus(sc(rho, pI), sc(sand(X, rho), pX)), plus(sc(sand(Y, rho), pX), sc(sand(Z, rho), pZ)));
    sameMatrix(tw(mixed), want(mixed));
    // |1> decays to |0> with chance g under damping but only g/2 after twirling; the twirled channel is unital
    const one: Matrix = [[c(0), c(0)], [c(0), c(1)]];
    near(damp(one)[0][0].re, g); near(tw(one)[0][0].re, g / 2);
    sameMatrix(tw(sc(I, 0.5)), sc(I, 0.5));
    near(processFidelity(ptm(damp)), processFidelity(ptm(tw)), 1e-12);
  }
});

test('averaging over every sequence of independent random Paulis equals the L-fold twirled channel (L up to 4)', () => {
  const t = 0.3, u = rot([1, 0, 1].map(x => x * S2), t), gate = coherent(u);
  for (const L of [1, 2, 3, 4]) {
    let acc = sc(I, 0);
    const total = 4 ** L;
    for (let m = 0; m < total; m++) {
      let rho = mixed;
      for (let k = 0; k < L; k++) { const P = paulis[(m >> (2 * k)) & 3]; rho = sand(P, gate(sand(P, rho))); } // P, noisy identity gate, P again
      acc = plus(acc, sc(rho, 1 / total));
    }
    sameMatrix(acc, power(twirl(gate), L)(mixed));
  }
});

test('Clifford gate: twirling with partner Paulis H P H gives the twirled noise followed by the same ideal gate', () => {
  const noise = coherent(unitary([1, 0, 0], 0.4));
  let acc = sc(I, 0);
  for (const P of paulis) { const Q = matMul(matMul(H, P), H); acc = plus(acc, sc(sand(Q, noise(sand(H, sand(P, mixed)))), 0.25)); }
  sameMatrix(acc, twirl(noise)(sand(H, mixed)));
});

test('identical coherent noise on separately added Paulis does not guarantee a Pauli channel', () => {
  const rotate = RZ(Math.PI / 4);
  // For a perfect idle, the actual pair of noisy Paulis has matrix (rotate P)(rotate P).
  const noisyPair: Channel = rho => paulis.reduce((acc, P) => {
    const noisyP = matMul(rotate, P);
    return plus(acc, sc(sand(matMul(noisyP, noisyP), rho), 0.25));
  }, sc(I, 0));
  // Independent Bloch calculation: the Pauli average of RZ(theta) has diagonal
  // (cos(theta), cos(theta), 1). The extra outer rotation leaves R_xy = -1/2.
  near(ptm(noisyPair)[0][1], -0.5, 1e-12);
  near(ptm(twirl(coherent(rotate)))[0][1], 0, 1e-12);
});

test('after L gates: closed forms for both axes', () => {
  for (const L of layerOptions.map(Number)) for (const t of angleOptions.map(Number)) {
    const x = twirling('x', String(t), String(L)), tilt = twirling('tilt', String(t), String(L));
    // X axis: rotation by L t; twirl: f_x = 1, f_y = f_z = cos(t)^L
    near(x.blockWrong[0], Math.sin(L * t / 2) ** 2, 1e-9);
    near(x.blockWrong[1], (1 - Math.cos(t) ** L) / 2, 1e-9);
    near(x.blockInfidelity[0], (2 / 3) * Math.sin(L * t / 2) ** 2, 1e-9);
    near(x.blockInfidelity[1], (1 - Math.cos(t) ** L) / 3, 1e-9);
    // tilted axis: |0> has Bloch component 1/sqrt2 along the axis; the rotation by L t gives chance sin^2(L t/2)/2
    near(tilt.blockWrong[0], Math.sin(L * t / 2) ** 2 / 2, 1e-9);
    near(tilt.blockWrong[1], (1 - Math.cos(t / 2) ** (2 * L)) / 2, 1e-9);
    near(tilt.blockInfidelity[0], (2 / 3) * Math.sin(L * t / 2) ** 2, 1e-9);
  }
});

test('large X rotations: independently twirled gates can oscillate in infidelity instead of growing monotonically', () => {
  // At theta = 2 pi/3 the X-flip chance is 3/4. Two such flips cancel.
  const twirled = twirl(coherent(RX(2 * Math.PI / 3)));
  near(averageInfidelity(ptm(twirled)), 2 / 3 * 3 / 4);
  near(averageInfidelity(ptm(power(twirled, 2))), 2 / 3 * 2 * 3 / 4 * 1 / 4);
  assert.ok(averageInfidelity(ptm(power(twirled, 3))) > averageInfidelity(ptm(power(twirled, 2))));
  // At theta = pi each gate flips for certain, giving exact odd-even alternation.
  const pi = twirl(coherent(RX(Math.PI)));
  for (let L = 1; L <= 4; L++) near(averageInfidelity(ptm(power(pi, L))), (L % 2) * 2 / 3);
});

test('one gate: process fidelity, average infidelity and this measurement probability agree at L = 1', () => {
  for (const ax of axes) for (const t of angleOptions) {
    const r = twirling(ax.value, t, '1');
    near(r.blockInfidelity[0], r.blockInfidelity[1], 1e-12);
    near(r.blockWrong[0], r.blockWrong[1], 1e-12);
    near(r.fidelity[0], r.fidelity[1], 1e-12);
    near(r.infidelity[0], r.infidelity[1], 1e-12);
    assert.equal(r.offDiagonal[1], 0);
    assert.ok(r.offDiagonal[0] > 0);
  }
});

// Worst case = half the diamond distance from the identity.
// Coherent: minimize |<phi|(U x I)|phi>| over states (grid over qubit density matrices), then sqrt(1 - min^2).
test('worst-case error: unitary gives |sin(t/2)|, found by scanning input states', () => {
  for (const ax of axes) for (const t of angleOptions.map(Number)) {
    const u = unitary(ax.n, t);
    let min = 1;
    const step = 0.1;
    for (let a = -10; a <= 10; a++) for (let b = -10; b <= 10; b++) for (let d = -10; d <= 10; d++) {
      const r = [a * step / 10, b * step / 10, d * step / 10].map(v => v * 10);
      if (Math.hypot(...r) > 1 + 1e-12) continue;
      const rho = sc(plus(plus(plus(I, sc(X, r[0])), sc(Y, r[1])), sc(Z, r[2])), 0.5);
      const m = matMul(u, rho);
      min = Math.min(min, Math.hypot(m[0][0].re + m[1][1].re, m[0][0].im + m[1][1].im));
    }
    near(Math.sqrt(1 - min * min), Math.abs(Math.sin(t / 2)), 1e-9);
    near(twirling(ax.value, String(t), '1').worst[0], Math.sin(t / 2), 1e-9);
  }
});

// Jacobi eigenvalues of a real symmetric matrix, for the trace norm of a difference of real density matrices.
function eigenvaluesSym(a0: number[][]): number[] {
  const n = a0.length, a = a0.map(r => r.slice());
  for (let sweep = 0; sweep < 60; sweep++) {
    let off = 0;
    for (let p = 0; p < n; p++) for (let q = p + 1; q < n; q++) off += a[p][q] ** 2;
    if (off < 1e-26) break;
    for (let p = 0; p < n; p++) for (let q = p + 1; q < n; q++) {
      if (Math.abs(a[p][q]) < 1e-30) continue;
      const th = (a[q][q] - a[p][p]) / (2 * a[p][q]), t = Math.sign(th || 1) / (Math.abs(th) + Math.sqrt(th * th + 1)), cs = 1 / Math.sqrt(t * t + 1), sn = t * cs;
      for (let k = 0; k < n; k++) { const kp = a[k][p], kq = a[k][q]; a[k][p] = cs * kp - sn * kq; a[k][q] = sn * kp + cs * kq; }
      for (let k = 0; k < n; k++) { const pk = a[p][k], qk = a[q][k]; a[p][k] = cs * pk - sn * qk; a[q][k] = sn * pk + cs * qk; }
    }
  }
  return a.map((r, i) => r[i]);
}

test('worst-case error of the twirled Pauli channel is 1 - p_I: the Choi trace distance to the identity channel', () => {
  // |Phi> = (|00> + |11>)/sqrt2 as a 4x4 projector; apply the twirled channel to the first qubit through its Pauli mixture
  const phi: Matrix = [[0.5, 0, 0, 0.5], [0, 0, 0, 0], [0, 0, 0, 0], [0.5, 0, 0, 0.5]].map(r => r.map(x => c(x)));
  for (const ax of axes) for (const t of angleOptions.map(Number)) {
    const u = unitary(ax.n, t);
    const p = pauliChances(u);
    let choi = phi.map(r => r.map(() => c(0)));
    paulis.forEach((P, k) => { const K = kron(P, I); choi = plus(choi, sc(sand(K, phi), p[k])); });
    const diff = plus(choi, sc(phi, -1));
    diff.forEach(row => row.forEach(x => near(x.im, 0, 1e-15))); // real for these axes (no Y component)
    const ev = eigenvaluesSym(diff.map(r => r.map(x => x.re)));
    near(ev.reduce((s, v) => s + Math.abs(v), 0) / 2, Math.sin(t / 2) ** 2, 1e-9);
    near(twirling(ax.value, String(t), '1').worst[1], Math.sin(t / 2) ** 2, 1e-9);
  }
});

test('worst-case against average error: (3/2) r <= worst <= sqrt(6 r) for a qubit; the Pauli case saturates the lower bound (Wallman and Emerson Eq. 3)', () => {
  for (const ax of axes) for (const t of angleOptions) {
    const r = twirling(ax.value, t, '1');
    near(r.worst[1], 1.5 * r.infidelity[1], 1e-12);
    assert.ok(r.worst[0] >= 1.5 * r.infidelity[0] - 1e-12);
    assert.ok(r.worst[0] <= Math.sqrt(6 * r.infidelity[0]) + 1e-12);
    assert.ok(r.worst[0] > 10 * r.worst[1] || Number(t) > 0.2); // coherent worst case is much larger at small angles
  }
});

test('numbers quoted in the lesson: theta = 0.05 rad, L = 20 and L = 100', () => {
  const a = twirling('x', '0.05', '20');
  assert.equal(a.blockInfidelity[0].toFixed(4), '0.1532');
  assert.equal(a.blockInfidelity[1].toFixed(4), '0.0082');
  assert.equal((a.blockInfidelity[0] / a.blockInfidelity[1]).toFixed(1), '18.6');
  assert.equal(a.blockWrong[0].toFixed(3), '0.230');
  assert.equal(a.blockWrong[1].toFixed(3), '0.012');
  assert.equal(a.worst[0].toFixed(4), '0.0250');
  assert.equal(a.worst[1].toFixed(6), '0.000625');
  assert.equal(a.offDiagonal[0].toFixed(4), '0.0500'); // sin(0.05)
  // independent value for the guess
  const ind = (2 / 3) * Math.sin(0.5) ** 2 / ((1 - Math.cos(0.05) ** 20) / 3);
  near(a.blockInfidelity[0] / a.blockInfidelity[1], ind, 1e-9);
  assert.equal(guess.choices[guess.answer], 'About 20 times');
  // coherent errors come back: at theta = 0.2 and L = 100 the coherent infidelity is below the twirled one
  const b = twirling('x', '0.2', '100');
  assert.ok(b.blockInfidelity[0] < b.blockInfidelity[1]);
  near(b.blockInfidelity[0], (2 / 3) * Math.sin(10) ** 2, 1e-9);
  // theta = 0.2, L = 5: still in the growing regime
  const s = twirling('x', '0.2', '5');
  assert.ok(s.blockInfidelity[0] / s.blockInfidelity[1] > 3);
});

test('lab rows parse and stay finite for every setting', () => {
  for (const ax of axes) for (const a of angleOptions) for (const l of layerOptions)
    for (const row of runMathLab(mathLab, { axis: ax.value, angle: a, layers: l })) assert.ok(!/NaN|Infinity/.test(row.value), row.label);
  const rows = out({ axis: 'x', angle: '0.05', layers: '20' });
  assert.equal(rows['After L gates: infidelity ratio, coherent over twirled'], '18.611');
});

test('rejects settings outside the listed options', () => {
  for (const control of mathLab.controls) assert.throws(() => runMathLab(mathLab, { ...defaults(mathLab), [control.key]: 'invalid' }), InputError);
  assert.throws(() => twirling('x', '0.3', '5'), InputError);
});
