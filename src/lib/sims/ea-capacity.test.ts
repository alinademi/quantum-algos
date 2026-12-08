import test from 'node:test';
import assert from 'node:assert/strict';
import { mathLab, guess, kraus, jointState, entropies, bestInput, classicalCapacity } from './ea-capacity.ts';
import { defaults, runMathLab, resultAnnouncement, InputError } from './math-lab.ts';
import { c, matMul, dagger, matVec, add, mul, kron, I, scale, type Matrix, type State } from '../quantum.ts';

import { outer, eigenvalues } from './separability.ts';
import { entropy } from './entanglement-entropy.ts';

const close = (a: number, b: number, tol = 1e-9) => assert.ok(Math.abs(a - b) <= tol, a + ' != ' + b);
const h = (p: number[]) => p.reduce((t, x) => (x > 1e-300 ? t - x * Math.log2(x) : t), 0);
const h2 = (x: number) => h([x, 1 - x]);
const PS = [0, 0.05, 0.1, 0.25, 0.5, 0.75];
const out = (v: Record<string, string>) => Object.fromEntries(runMathLab(mathLab, v).map((r) => [r.label, r.value]));

// Independent closed forms, derived by hand. With lambda = 4p/3 the channel is (1 - lambda) rho + lambda I/2, and
// (id ⊗ N)(phi_q) = (1 - lambda) phi_q + lambda diag(q, q, 1-q, 1-q)/2. In the basis |01>, |10> it is diagonal with
// lambda q/2 and lambda (1-q)/2; in |00>, |11> it is the 2x2 block with trace 1 - lambda/2 and
// determinant q(1-q)((1 - lambda/2)^2 - (1 - lambda)^2).
function closedForm(p: number, q: number) {
  const lam = 4 * p / 3, T = 1 - lam / 2, det = q * (1 - q) * (T * T - (1 - lam) ** 2);
  const disc = Math.sqrt(Math.max(0, T * T / 4 - det));
  const ab = h([lam * q / 2, lam * (1 - q) / 2, T / 2 + disc, T / 2 - disc]);
  const b = h([(1 - lam) * q + lam / 2, (1 - lam) * (1 - q) + lam / 2]);
  return { a: h2(q), b, ab, mutual: h2(q) + b - ab };
}

test('Kraus operators are complete and the joint state is a density matrix', () => {
  for (const p of PS) {
    const total = kraus(p).map((K) => matMul(dagger(K), K)).reduce((t, m) => t.map((r, i) => r.map((x, j) => add(x, m[i][j]))));
    total.forEach((r, i) => r.forEach((x, j) => { close(x.re, i === j ? 1 : 0); close(x.im, 0); }));
    for (const q of [0.5, 0.75, 0.9, 1]) {
      const J = jointState(p, q);
      close(J.reduce((t, r, i) => t + r[i].re, 0), 1);
      J.forEach((r, i) => r.forEach((x, j) => { close(x.re, J[j][i].re); close(x.im, -J[j][i].im); }));
    }
  }
});

test('entropies match the closed forms for every p and q', () => {
  for (const p of PS) for (const q of [0.5, 0.75, 0.9, 0.99, 1]) {
    const e = entropies(p, q), f = closedForm(p, q);
    close(e.a, f.a); close(e.b, f.b); close(e.ab, f.ab); close(e.mutual, f.mutual);
    assert.ok(e.mutual >= -1e-9 && e.mutual <= 2 + 1e-9);
  }
});

test('maximally mixed input: Bell-diagonal state with eigenvalues (1-p, p/3, p/3, p/3), I = 2 - h2(p) - p log2 3', () => {
  for (const p of PS) {
    const closed = 2 - h([1 - p, p / 3, p / 3, p / 3]);
    close(entropies(p, 0.5).mutual, closed);
    close(closed, 2 - h2(p) - p * Math.log2(3));
    close(entropies(p, 0.5).coherent, closed - 1);   // I = S(A) + I_c, with S(A) = 1
  }
});

test('C_E is the maximum over inputs: a fine grid never beats it, and the peak is the maximally mixed input', () => {
  for (const p of PS) {
    const best = bestInput(p);
    let top = 0;
    for (let i = 0; i <= 200; i++) top = Math.max(top, entropies(p, i / 200).mutual);
    assert.ok(best.value >= top - 1e-9);
    close(best.value, 2 - h2(p) - p * Math.log2(3));
    if (p < 0.75) close(best.q, 0.5, 1e-5);
    // concave in the input: second differences are not positive
    for (const q of [0.2, 0.4, 0.6]) assert.ok(entropies(p, q - 0.05).mutual + entropies(p, q + 0.05).mutual - 2 * entropies(p, q).mutual <= 1e-9);
  }
});

test('published values: noiseless qubit C_E = 2 and C = 1; 2/3 depolarizing (p = 1/2) has C_E = 0.2075 and C = 0.0817', () => {
  close(bestInput(0).value, 2);
  close(classicalCapacity(0), 1);
  close(bestInput(0.5).value, 0.2075, 5e-5);
  close(classicalCapacity(0.5), 0.0817, 5e-5);
  close(bestInput(0.75).value, 0);
  close(classicalCapacity(0.75), 0);
});

test('classical capacity: the output entropy of every pure input is h2(2p/3), and the ensemble |0>,|1> reaches 1 - h2(2p/3)', () => {
  const rand = [[0.3, 1.1], [1.2, 4.0], [2.6, 0.4], [0, 0], [Math.PI, 0]];
  for (const p of PS) {
    const lowest = 1 - 2 * p / 3;
    for (const [t, ph] of rand) {
      const psi: State = [c(Math.cos(t / 2)), c(Math.sin(t / 2) * Math.cos(ph), Math.sin(t / 2) * Math.sin(ph))];
      let rho: Matrix = [[c(0), c(0)], [c(0), c(0)]];
      for (const K of kraus(p)) {
        const v = matVec(K, psi);
        rho = rho.map((r, i) => r.map((x, j) => add(x, mul(v[i], { re: v[j].re, im: -v[j].im }))));
      }
      const tr = rho[0][0].re + rho[1][1].re, det = rho[0][0].re * rho[1][1].re - (rho[0][1].re ** 2 + rho[0][1].im ** 2);
      const l1 = tr / 2 + Math.sqrt(Math.max(0, tr * tr / 4 - det));
      close(l1, lowest);
      close(h2(l1), h2(2 * p / 3));
    }
    close(classicalCapacity(p), 1 - h2(2 * p / 3));
    assert.ok(classicalCapacity(p) <= bestInput(p).value + 1e-9, 'C <= C_E');
  }
});

test('hashing bound: coherent information at the maximally mixed input is positive only below p about 0.1893', () => {
  const f = (p: number) => entropies(p, 0.5).coherent;
  assert.ok(f(0.18) > 0 && f(0.2) < 0);
  let lo = 0.1, hi = 0.3;
  for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (f(m) > 0) lo = m; else hi = m; }
  close(lo, 0.1893, 1e-4);
});

test('the ratio C_E / C approaches 3 near complete depolarization (BSST)', () => {
  const r = (p: number) => bestInput(p).value / classicalCapacity(p);
  assert.ok(r(0.7) > 2.5 && r(0.7) < 3);
  close(r(0.7499), 3, 0.01);
  assert.ok(r(0.7499) > r(0.7));
});

test('ratio C_E / C at p = 1/2 is about 2.5, from the closed forms; the erasure channel has C_E = 2(1 - e) for every e (BSST Table 1: 1 at e = 1/2)', () => {
  const ratio = (2 - h2(0.5) - 0.5 * Math.log2(3)) / (1 - h2(1 / 3));
  close(ratio, 2.5398796651, 1e-9);
  close(bestInput(0.5).value / classicalCapacity(0.5), ratio);
  assert.equal(ratio.toFixed(1), '2.5');
  // Erasure channel, maximally mixed input: spectra by hand. AB: (1 - e), e/2, e/2. B: (1 - e)/2 twice and e. A: 1 bit.
  for (const e of [0, 0.1, 0.5, 0.9, 1]) close(1 + h([(1 - e) / 2, (1 - e) / 2, e]) - h([1 - e, e / 2, e / 2]), 2 * (1 - e));
});

test('lab: best input is shown rounded, and as "any" when every input gives 0', () => {
  assert.equal(out({ p: '0.5', q: '0.5' })['Best input population q for C_E'], '0.5');
  assert.equal(out({ p: '0.75', q: '0.5' })['Best input population q for C_E'], 'any (every input gives 0)');
});

test('lab: every setting runs, matches the closed forms and ends with the right guess', () => {
  for (const p of mathLab.controls[0].options!.map((o) => o.value)) for (const q of mathLab.controls[1].options!.map((o) => o.value)) {
    const r = out({ p, q }), f = closedForm(+p, +q);
    close(+r['Mutual information I(A:B) (bits/use)'], f.mutual);
    close(+r['Entanglement-assisted capacity C_E (bits/use)'], 2 - h2(+p) - +p * Math.log2(3));
    close(+r['Unassisted classical capacity C (bits/use)'], 1 - h2(2 * +p / 3));
    close(+r['Coherent information S(B) − S(AB) (bits)'], f.b - f.ab);
    const hashing = 1 - h2(+p) - +p * Math.log2(3);
    close(+r['Coherent information at q = 0.5 (bits)'], hashing);
    close(+r['Quantum rate lower bound (qubits/use)'], Math.max(0, hashing));
    const status = r['Quantum capacity Q'];
    if (+p === 0) assert.equal(status, '1 qubit/use (exact)');
    else if (+p >= 0.25) assert.equal(status, '0 qubits/use (antidegradable; exact)');
    else assert.match(status, /not known exactly/);
    assert.ok(+r['Mutual information I(A:B) (bits/use)'] <= +r['Entanglement-assisted capacity C_E (bits/use)'] + 1e-9);
  }
  assert.equal(guess.choices[guess.answer], 'About 0.21 bit per use: more than double');
});

test('rejects settings outside the listed options', () => {
  for (const ctl of mathLab.controls) assert.throws(() => runMathLab(mathLab, { ...defaults(mathLab), [ctl.key]: 'invalid' }), InputError);
});

// Independent channel constructions for the equality counterexamples in #480.
// For a dephaser, the Kraus projectors destroy the off-diagonal terms; for a
// pure replacer, K_i = |0><i|. Neither construction calls the depolarizing sim.
test('fully dephasing and constant channels need not gain any classical capacity from entanglement', () => {
  const dephase = [[[c(1), c(0)], [c(0), c(0)]], [[c(0), c(0)], [c(0), c(1)]]];
  const replace = [dephase[0], [[c(0), c(1)], [c(0), c(0)]]];
  for (const q of [0, 0.2, 0.5, 0.8, 1]) {
    const phi = [c(Math.sqrt(q)), c(0), c(0), c(Math.sqrt(1 - q))];
    for (const [ks, expected] of [[dephase, h2(q)], [replace, 0]] as const) {
      const J = ks.map(K => {
        const v = matVec(kron(I, K), phi);
        return outer(v);
      }).reduce((A, B) => A.map((r, i) => r.map((x, j) => add(x, B[i][j]))));
      const B = [0, 1].map(i => [0, 1].map(j => add(J[i][j], J[i + 2][j + 2])));
      close(J.reduce((sum, r, i) => sum + r[i].re, 0), 1);
      close(h2(q) + entropy(eigenvalues(B)) - entropy(eigenvalues(J)), expected);
    }
  }
  // Unassisted orthogonal letters through dephasing are distinguishable;
  // through the replacer, either letter yields exactly the same state.
  for (const [ks, expected] of [[dephase, 1], [replace, 0]] as const) {
    const outputs = [0, 1].map(i => ks.map(K => outer(matVec(K, [c(1 - i), c(i)])))
      .reduce((A, B) => A.map((r, j) => r.map((x, k) => add(x, B[j][k])))));
    const average = outputs[0].map((r, i) => r.map((x, j) => scale(add(x, outputs[1][i][j]), 0.5)));
    close(entropy(eigenvalues(average)) - outputs.reduce((s, x) => s + entropy(eigenvalues(x))/2, 0), expected);
  }
});

test('zero capacity boundaries: a completely depolarizing channel gives zero mutual information for any input', () => {
  for (const q of [0, 0.2, 0.5, 0.8, 1]) {
    close(entropies(0.75, q).mutual, 0);
    close(entropies(0, q).mutual, 2 * h2(q));
  }
  assert.equal(out({ p: '0.75', q: '0.9' })['Ratio C_E / C'], 'undefined (C = 0)');
});

// The long result text was silent during native Orca Calculate and Reset (#480).
// Keep the full rows but avoid an overlong announcement in every setting.
test('all settings expose a concise complete screen-reader result', () => {
  for (const p of mathLab.controls[0].options!) for (const q of mathLab.controls[1].options!) {
    const rows = runMathLab(mathLab, { p: p.value, q: q.value });
    const speech = resultAnnouncement(rows);
    assert.ok(speech.length <= 900, 'overlong result: ' + speech.length + ' characters');
    assert.equal(rows.length, 15);
    for (const row of rows) {
      assert.ok(speech.includes(row.label));
      assert.ok(speech.includes(row.value.replace(/\.+$/, '')));
    }
  }
});
