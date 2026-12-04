import test from 'node:test';
import assert from 'node:assert/strict';
import { c, X, Y, Z, I, RX, RY, RZ, matMul, dagger, inner, scale as scaleC, type Matrix, type State } from '../quantum.ts';
import {
  mathLab, guess, zoo, distill, dominantValue, fitLine, hamiltonian, parityProjector, circuit, methods, noises, strengthOptions, trainingAngles,
  A_TARGET, B_TARGET, type NoiseKind,
} from './mitigation-zoo.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const near = (a: number, b: number, tol = 1e-9) => assert.ok(Math.abs(a - b) <= tol, a + ' != ' + b);
const out = (v: Record<string, string>) => Object.fromEntries(runMathLab(mathLab, v).map(r => [r.label, r.value]));

// ---- Independent construction: pure-state branches. The noisy state is rho = sum over branches |v><v| with unnormalized v.
const vscale = (v: State, k: number): State => v.map(x => scaleC(x, k));
const vadd = (a: State, b: State): State => a.map((x, i) => c(x.re + b[i].re, x.im + b[i].im));
const vsub = (a: State, b: State): State => a.map((x, i) => c(x.re - b[i].re, x.im - b[i].im));
// single-qubit gate on a two-qubit vector, written out by hand (qubit 0 is the high bit); it accepts unnormalized and zero vectors
function g1(v: State, u: Matrix, q: number): State {
  const w: State = v.map(() => c(0));
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) {
    const other = q === 0 ? (i & 1) === (j & 1) : (i >> 1) === (j >> 1);
    if (!other) continue;
    const row = q === 0 ? i >> 1 : i & 1, col = q === 0 ? j >> 1 : j & 1, m = u[row][col];
    w[i] = c(w[i].re + m.re * v[j].re - m.im * v[j].im, w[i].im + m.re * v[j].im + m.im * v[j].re);
  }
  return w;
}
const cnotVec = (v: State): State => [v[0], v[1], v[3], v[2]];
const dampK = (p: number): Matrix[] => [[[c(1), c(0)], [c(0), c(Math.sqrt(1 - p))]], [[c(0), c(Math.sqrt(p))], [c(0), c(0)]]];

function slot(list: State[], q: number, kind: NoiseKind, p: number): State[] {
  if (p === 0) return list;
  if (kind === 'coh') return list.map(v => g1(v, RX(p), q));
  if (kind === 'dephase') return list.flatMap(v => [vscale(v, Math.sqrt(1 - p)), vscale(g1(v, Z, q), Math.sqrt(p))]);
  if (kind === 'depol') return list.flatMap(v => [vscale(v, Math.sqrt(1 - 3 * p / 4)), ...[X, Y, Z].map(P => vscale(g1(v, P, q), Math.sqrt(p / 4)))]);
  return list.flatMap(v => dampK(p).map(K => g1(v, K, q)));
}
function branches(a: number, b: number, kind: NoiseKind, p: number): State[] {
  let list: State[] = [[c(1), c(0), c(0), c(0)]];
  list = slot(list.map(v => g1(v, RY(a), 0)), 0, kind, p);
  list = slot(list.map(v => g1(v, X, 1)), 1, kind, p);
  list = list.map(cnotVec);
  list = slot(slot(list, 0, kind, p), 1, kind, p);
  list = slot(list.map(v => g1(v, RZ(b), 0)), 0, kind, p);
  return list;
}
// H v = (XX v + YY v)/2 + (Z1 v - Z2 v)/2, built with single-qubit gate applications only
const applyH = (v: State): State => {
  const xx = g1(g1(v, X, 0), X, 1), yy = g1(g1(v, Y, 0), Y, 1);
  const z1 = g1(v, Z, 0), z2 = g1(v, Z, 1);
  return vadd(vscale(vadd(xx, yy), 0.5), vscale(vsub(z1, z2), 0.5));
};
const applyZZ = (v: State) => g1(g1(v, Z, 0), Z, 1);
const applyPi = (v: State) => vscale(vsub(v, applyZZ(v)), 0.5);
const ev = (v: State, w: State) => inner(v, w).re; // <v|w>, real part (the operators here are Hermitian, so the sums are real)
const outer = (list: State[]): Matrix => {
  const rho = Array.from({ length: 4 }, () => Array.from({ length: 4 }, () => c(0)));
  for (const v of list) for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) {
    const x = v[i], y = v[j]; // |v><v|_ij = v_i conj(v_j)
    rho[i][j] = c(rho[i][j].re + x.re * y.re + x.im * y.im, rho[i][j].im + x.im * y.re - x.re * y.im);
  }
  return rho;
};
const tr = (m: Matrix) => m.reduce((s, r, i) => s + r[i].re, 0);
const rhoPow = (rho: Matrix, m: number) => { let r = rho; for (let k = 1; k < m; k++) r = matMul(r, rho); return r; };

function independent(a: number, b: number, kind: NoiseKind, p: number) {
  const list = branches(a, b, kind, p);
  const raw = list.reduce((t, v) => t + ev(v, applyH(v)), 0);
  const total = list.reduce((t, v) => t + ev(v, v), 0);
  const kept = list.reduce((t, v) => t + ev(applyPi(v), applyPi(v)), 0);
  const sym = list.reduce((t, v) => t + ev(applyPi(v), applyH(applyPi(v))), 0) / kept;
  return { list, raw, total, kept, sym, rho: outer(list) };
}

test('ideal toy: energy is cos a + sin a cos b = -1.2071, parity is -1, H keeps the parity, ground energy is -sqrt2', () => {
  const ideal = independent(A_TARGET, B_TARGET, 'dephase', 0);
  near(ideal.raw, Math.cos(A_TARGET) + Math.sin(A_TARGET) * Math.cos(B_TARGET));
  assert.equal(ideal.raw.toFixed(4), '-1.2071');
  const v = ideal.list[0];
  const zz = applyZZ(v);
  v.forEach((x, i) => { near(zz[i].re, -x.re); near(zz[i].im, -x.im); });
  // H commutes with ZZ on this state and on a generic one
  const w: State = [c(0.3, 0.1), c(-0.5, 0.2), c(0.4, -0.3), c(0.2, 0.6)];
  const a = applyH(applyZZ(w)), b = applyZZ(applyH(w));
  a.forEach((x, i) => { near(x.re, b[i].re); near(x.im, b[i].im); });
  // ground state: in the basis |01>, |10> the matrix is [[1, 1], [1, -1]], so the vector (1, -(1 + sqrt2)) has energy -sqrt2
  const g: State = [c(0), c(1), c(-(1 + Math.SQRT2)), c(0)];
  const hg = applyH(g);
  g.forEach((x, i) => { near(hg[i].re, -Math.SQRT2 * x.re); near(hg[i].im, -Math.SQRT2 * x.im); });
  // the sim's matrices agree with the pure-state construction
  const H = hamiltonian(), Pi = parityProjector();
  const ket: State = [c(0), c(1), c(2), c(0)];
  const hk = applyH(ket);
  for (let i = 0; i < 4; i++) near(H[i].reduce((t, x, j) => t + x.re * ket[j].re, 0), hk[i].re);
  for (let i = 0; i < 4; i++) near(Pi[i].reduce((t, x, j) => t + x.re * ket[j].re, 0), applyPi(ket)[i].re);
});

test('the noisy state of the sim equals the independent pure-state branches for every noise type and strength', () => {
  for (const nz of noises) for (const s of strengthOptions) {
    const p = Number(s), ind = independent(A_TARGET, B_TARGET, nz.value, p), rho = circuit(A_TARGET, B_TARGET, nz.value, p);
    near(ind.total, 1);
    near(tr(rho), 1);
    ind.rho.forEach((row, i) => row.forEach((x, j) => { near(rho[i][j].re, x.re, 1e-12); near(rho[i][j].im, x.im, 1e-12); }));
  }
});

test('symmetry check: raw energy, kept fraction and post-selected energy match the independent values', () => {
  for (const nz of noises) for (const s of strengthOptions) {
    const p = Number(s), ind = independent(A_TARGET, B_TARGET, nz.value, p), r = zoo('symmetry', nz.value, s) as any;
    near(r.raw, ind.raw, 1e-12); near(r.kept, ind.kept, 1e-12); near(r.mitigated, ind.sym, 1e-12);
  }
});

test('dephasing never breaks the parity: the check always passes and the energy is unchanged; depolarizing and damping are caught in part', () => {
  for (const s of strengthOptions) {
    const r = zoo('symmetry', 'dephase', s) as any;
    near(r.kept, 1, 1e-12); near(r.mitigated, r.raw, 1e-12);
    assert.ok((zoo('symmetry', 'depol', s) as any).kept < 1 - 1e-3);
    assert.ok((zoo('symmetry', 'damp', s) as any).kept < 1 - 1e-3);
  }
  // with depolarizing and damping noise the kept runs are closer to the ideal, but not equal to it
  for (const nz of ['depol', 'damp'] as const) for (const s of strengthOptions) {
    const r = zoo('symmetry', nz, s) as any;
    assert.ok(Math.abs(r.mitigated - r.ideal) < Math.abs(r.raw - r.ideal));
    assert.ok(Math.abs(r.mitigated - r.ideal) > 1e-3);
  }
  // guess: computed answer is the "same" choice and the independent values agree
  assert.equal(guess.choices[guess.answer], 'The same as the unmitigated value, because no run is discarded');
  const ind = independent(A_TARGET, B_TARGET, 'dephase', 0.1);
  near(ind.kept, 1, 1e-12); near(ind.sym, ind.raw, 1e-12);
});

test('virtual distillation matches tr(H rho^M)/tr(rho^M) built from the independent branches, for M = 2 (Gram matrix) and M = 3', () => {
  for (const nz of noises) for (const s of strengthOptions) {
    const p = Number(s), ind = independent(A_TARGET, B_TARGET, nz.value, p);
    // M = 2 through the Gram matrix G_ij = <v_i|v_j>: tr(rho^2) = sum |G_ij|^2, tr(H rho^2) = sum G_ij <v_j|H v_i>
    const hv = ind.list.map(applyH);
    let t2 = 0, h2 = 0;
    ind.list.forEach((vi, i) => ind.list.forEach((vj, j) => { const g = inner(vi, vj), q = inner(vj, hv[i]); t2 += g.re * g.re + g.im * g.im; h2 += g.re * q.re - g.im * q.im; }));
    near((zoo('vd2', nz.value, s) as any).mitigated, h2 / t2, 1e-10);
    near((zoo('vd2', nz.value, s) as any).purity, t2, 1e-9);
    // M = 3 through the density matrix of the branches and an explicit product with H as a 4x4 matrix built from basis vectors
    const cols = [0, 1, 2, 3].map(j => applyH([0, 1, 2, 3].map(k => c(k === j ? 1 : 0)))); // column j of H is H e_j
    const Hm: Matrix = [0, 1, 2, 3].map(i => [0, 1, 2, 3].map(j => cols[j][i]));
    const rho3 = rhoPow(ind.rho, 3);
    near((zoo('vd3', nz.value, s) as any).mitigated, tr(matMul(Hm, rho3)) / tr(rho3), 1e-10);
  }
});

test('virtual distillation of a global depolarized pure state: closed form E (l1^M - l^M) / (l1^M + 3 l^M)', () => {
  const psi = branches(A_TARGET, B_TARGET, 'dephase', 0)[0];
  const E = ev(psi, applyH(psi));
  const base = outer([psi]);
  for (const q of [0.1, 0.4, 0.8]) for (const M of [2, 3, 5]) {
    const rho = base.map((row, i) => row.map((x, j) => c((1 - q) * x.re + (i === j ? q / 4 : 0), (1 - q) * x.im)));
    const l1 = 1 - q + q / 4, l = q / 4;
    near(distill(rho, hamiltonian(), M), E * (l1 ** M - l ** M) / (l1 ** M + 3 * l ** M), 1e-10);
    near(dominantValue(rho, hamiltonian()), E, 1e-9);
  }
});

test('the many-copy limit equals the expectation in the dominant eigenvector found by power iteration, and VD never changes a pure state', () => {
  for (const nz of noises) for (const s of strengthOptions) {
    const ind = independent(A_TARGET, B_TARGET, nz.value, Number(s)), r = zoo('vd2', nz.value, s) as any;
    let u: State = [c(0.3, 0.2), c(0.5, -0.1), c(0.4, 0.3), c(0.1, 0.6)];
    for (let k = 0; k < 3000; k++) {
      const w = [0, 1, 2, 3].map(i => ind.rho[i].reduce((t, x, j) => c(t.re + x.re * u[j].re - x.im * u[j].im, t.im + x.re * u[j].im + x.im * u[j].re), c(0)));
      const n = Math.sqrt(w.reduce((t, x) => t + x.re * x.re + x.im * x.im, 0));
      u = w.map(x => c(x.re / n, x.im / n));
    }
    near(r.floor, ev(u, applyH(u)), 1e-8);
  }
  for (const s of strengthOptions) { // coherent noise keeps the state pure: purity 1 and VD returns the unmitigated value
    const r = zoo('vd2', 'coh', s) as any;
    near(r.purity, 1, 1e-12); near(r.mitigated, r.raw, 1e-12); near(r.floor, r.raw, 1e-9);
  }
});

test('virtual distillation: the error is not monotone in M (the estimate crosses the ideal value). The M -> infinity value is a noise floor set by the dominant eigenvector', () => {
  const r2 = zoo('vd2', 'dephase', '0.05') as any, r3 = zoo('vd3', 'dephase', '0.05') as any;
  // quoted in the lesson: with dephasing 0.05 two copies are within 1e-3 of the ideal and three copies overshoot
  assert.ok(Math.abs(r2.mitigated - r2.ideal) < 1e-3);
  assert.ok(Math.abs(r3.mitigated - r3.ideal) > Math.abs(r2.mitigated - r2.ideal));
  assert.ok(r3.mitigated < r3.ideal);
  // the floor is not the ideal value
  assert.ok(Math.abs(r2.floor - r2.ideal) > 1e-3);
  // depolarizing p = 0.1: 2 and 3 copies are much closer than the raw value, and even the many-copy floor keeps a small error
  const d2 = zoo('vd2', 'depol', '0.1') as any, d3 = zoo('vd3', 'depol', '0.1') as any;
  const e = (x: number) => Math.abs(x - d2.ideal);
  assert.ok(e(d2.raw) > e(d2.mitigated) && e(d2.mitigated) > e(d3.mitigated));
  assert.ok(e(d2.floor) > 1e-3);
  assert.ok(e(d2.raw) / e(d3.mitigated) > 50);
});

test('Clifford data regression: training circuits are Clifford and the fit matches normal equations on independent values', () => {
  // each training angle maps X, Y, Z to signed Paulis (Clifford)
  const isSignedPauli = (m: Matrix) => {
    const flat = m.flat();
    return [I, X, Y, Z].some(P => [1, -1].some(sg => P.flat().every((x, i) => Math.abs(x.re * sg - flat[i].re) < 1e-12 && Math.abs(x.im * sg - flat[i].im) < 1e-12)));
  };
  for (const U of [RY(Math.PI / 2), RY(Math.PI), RZ(Math.PI / 2), RZ(Math.PI)])
    for (const P of [X, Y, Z]) assert.ok(isSignedPauli(matMul(matMul(U, P), dagger(U))));
  assert.equal(trainingAngles.length, 4);
  for (const nz of noises) for (const s of strengthOptions) {
    const p = Number(s), r = zoo('cdr', nz.value, s) as any;
    const noisy = trainingAngles.map(([a, b]) => independent(a, b, nz.value, p).raw);
    const exact = trainingAngles.map(([a, b]) => independent(a, b, nz.value, 0).raw);
    noisy.forEach((x, i) => near(r.noisy[i], x, 1e-12));
    exact.forEach((x, i) => { near(r.exact[i], x, 1e-12); near(x, Math.cos(trainingAngles[i][0]) + Math.sin(trainingAngles[i][0]) * Math.cos(trainingAngles[i][1]), 1e-12); });
    // normal equations: minimise sum (exact - a x - b)^2
    const n = 4, sx = noisy.reduce((t, v) => t + v, 0), sy = exact.reduce((t, v) => t + v, 0);
    const sxx = noisy.reduce((t, v) => t + v * v, 0), sxy = noisy.reduce((t, v, i) => t + v * exact[i], 0);
    const a = (n * sxy - sx * sy) / (n * sxx - sx * sx), b = (sy - a * sx) / n;
    near(r.a1, a, 1e-9); near(r.a2, b, 1e-9);
    near(r.mitigated, a * independent(A_TARGET, B_TARGET, nz.value, p).raw + b, 1e-9);
    // the residual of the fit is the smallest over perturbed lines
    const sse = (aa: number, bb: number) => noisy.reduce((t, v, i) => t + (exact[i] - aa * v - bb) ** 2, 0);
    for (const [da, db] of [[1e-3, 0], [-1e-3, 0], [0, 1e-3], [0, -1e-3]]) assert.ok(sse(a, b) <= sse(a + da, b + db) + 1e-15);
  }
});

test('CDR is exact when the noise scales every value by one factor (global depolarizing, Czarnik et al. Appendix A) and fitLine recovers it', () => {
  const exact = [-1, 0, 0.3, 1.2];
  for (const r of [0.9, 0.6, 0.3]) {
    const noisy = exact.map(x => r * x); // E_noisy = r E_exact + (1 - r) tr(H)/d, with tr H = 0
    const { a1, a2 } = fitLine(noisy, exact);
    near(a1, 1 / r, 1e-12); near(a2, 0, 1e-12);
  }
});

test('numbers quoted in the lesson', () => {
  const d = (m: string, nz: string, s: string) => zoo(m, nz, s) as any;
  // depolarizing p = 0.1
  assert.equal(d('symmetry', 'depol', '0.1').raw.toFixed(3), '-0.827');
  assert.equal(d('symmetry', 'depol', '0.1').kept.toFixed(3), '0.828');
  assert.equal(d('symmetry', 'depol', '0.1').mitigated.toFixed(3), '-0.999');
  assert.equal(d('vd2', 'depol', '0.1').mitigated.toFixed(3), '-1.165');
  assert.equal(d('vd3', 'depol', '0.1').mitigated.toFixed(3), '-1.213');
  assert.equal(d('vd2', 'depol', '0.1').floor.toFixed(3), '-1.220');
  assert.equal(d('cdr', 'depol', '0.1').mitigated.toFixed(3), '-1.183');
  // dephasing p = 0.1
  assert.equal(d('symmetry', 'dephase', '0.1').raw.toFixed(3), '-0.912');
  assert.equal(d('vd2', 'dephase', '0.05').mitigated.toFixed(4), '-1.2070');
  assert.equal(d('vd3', 'dephase', '0.05').mitigated.toFixed(3), '-1.223');
  assert.equal(d('cdr', 'dephase', '0.1').mitigated.toFixed(3), '-1.010');
  // coherent p = 0.1: purity 1, VD returns the raw value, CDR moves it a little
  assert.equal(d('vd2', 'coh', '0.1').raw.toFixed(4), '-1.2436');
  assert.equal(d('vd2', 'coh', '0.1').mitigated.toFixed(4), '-1.2436');
  assert.equal((d('symmetry', 'coh', '0.1').raw - d('symmetry', 'coh', '0.1').ideal).toFixed(3), '-0.037');
  assert.equal((d('symmetry', 'coh', '0.1').mitigated - d('symmetry', 'coh', '0.1').ideal).toFixed(3), '-0.053');
  assert.equal(d('cdr', 'coh', '0.1').mitigated.toFixed(3), '-1.217');
  assert.equal(d('vd2', 'dephase', '0.1').mitigated.toFixed(3), '-1.151');
  assert.equal(d('symmetry', 'dephase', '0.1').mitigated.toFixed(3), '-0.912');
  assert.equal(d('symmetry', 'depol', '0.1').ideal.toFixed(3), '-1.207');
  near(1 / d('symmetry', 'depol', '0.1').kept, 1.2077, 1e-3);
});

test('lab rows parse and stay finite for every setting', () => {
  for (const m of methods) for (const nz of noises) for (const s of strengthOptions) {
    const rows = runMathLab(mathLab, { method: m.value, noise: nz.value, strength: s });
    for (const row of rows) assert.ok(!/NaN|Infinity/.test(row.value), row.label);
    const o = Object.fromEntries(rows.map(r => [r.label, r.value]));
    assert.equal(o['Ideal ⟨H⟩'], '-1.207107');
    assert.ok(Number.isFinite(Number(o['Mitigated ⟨H⟩'])));
  }
  const symmetry = zoo('symmetry', 'depol', '0.1');
  assert.ok('kept' in symmetry);
  assert.equal(out({ method: 'symmetry', noise: 'depol', strength: '0.1' })['Shot overhead 1 / fraction kept'], (1 / symmetry.kept).toFixed(6));
});

test('rejects settings outside the listed options', () => {
  for (const control of mathLab.controls) assert.throws(() => runMathLab(mathLab, { ...defaults(mathLab), [control.key]: 'invalid' }), InputError);
  assert.throws(() => zoo('symmetry', 'depol', '0.3'), InputError);
});
