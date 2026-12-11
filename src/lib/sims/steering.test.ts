import test from 'node:test';
import assert from 'node:assert/strict';
import * as q from '../quantum.ts';
import { mathLab, guess, status, unsteerableBound, AXES, werner, run, STEER_ALL_PROJECTIVE, BELL_LOCAL_UP_TO, BELL_VIOLATED_ABOVE, BELL_VIOLATED_PUBLISHED_ABOVE } from './steering.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const out = (v: Record<string, string>) => Object.fromEntries(runMathLab(mathLab, v).map(r => [r.label, r.value]));
const num = (s: string) => Number(s.replace('−', '-'));
const close = (a: number, b: number, tol = 1e-9) => assert.ok(Math.abs(a - b) <= tol, a + ' != ' + b);
const parseP = (s: string) => (s === '1/3' ? 1 / 3 : Number(s));
const P_OPTIONS = mathLab.controls[0].options!.map(o => o.value);
const AX_OPTIONS = mathLab.controls[1].options!.map(o => o.value);
const phi = (1 + Math.sqrt(5)) / 2;

test('Werner matrix equals the hand-written 4x4 matrix, trace 1, eigenvalue p + (1-p)/4 on the singlet', () => {
  for (const p of [0, 0.3, 1 / 3, 0.5, 1]) {
    const W = werner(p), a = p / 2 + (1 - p) / 4, b = (1 - p) / 4, off = -p / 2;
    const want = [[b, 0, 0, 0], [0, a, off, 0], [0, off, a, 0], [0, 0, 0, b]];
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { close(W[i][j].re, want[i][j], 1e-15); close(W[i][j].im, 0, 1e-15); }
  }
});

test('entanglement: smallest partial-transpose eigenvalue is (1 - 3p)/4 (closed form), negative exactly above 1/3', () => {
  for (const pv of P_OPTIONS) for (const ax of AX_OPTIONS) {
    const p = parseP(pv), r = out({ p: pv, axes: ax });
    close(num(r['Smallest eigenvalue of the partial transpose, (1 − 3p)/4']), (1 - 3 * p) / 4);
    assert.equal(r['Entangled? (PPT test, exact for two qubits)'], p > 1 / 3 + 1e-12 ? 'yes' : 'no');
  }
  // closed form check by hand: partial transpose of the Werner matrix swaps the two off-diagonal entries into the corners
  for (const p of [0.2, 0.5, 0.9]) {
    const a = p / 2 + (1 - p) / 4, b = (1 - p) / 4, off = -p / 2;
    // rho^Gamma = [[b,0,0,off],[0,a,0,0],[0,0,a,0],[off,0,0,b]]: eigenvalues a, a, b + off, b - off
    const eig = [a, a, b + off, b - off].sort((x, y) => x - y);
    close(eig[0], (1 - 3 * p) / 4);
  }
});

test('the linear steering score equals n p, from Pauli correlators of the singlet built by hand', () => {
  for (const pv of P_OPTIONS) for (const ax of AX_OPTIONS) {
    const p = parseP(pv), r = out({ p: pv, axes: ax });
    const axes = AXES[ax];
    // singlet: <(m.sigma) (x) (n.sigma)> = -m.n, so <(m.sigma) (x) (m.sigma)> = -p for a unit m
    const score = axes.reduce((t) => t + p, 0);
    close(num(r['Linear steering test with ' + ax + ' axes: score with Bob’s outcomes reversed']), score);
  }
});

test('unsteerable bound L: independent hill climb of max_u sum_k |m_k . u| matches the sign enumeration; closed forms', () => {
  const R = q.rng(11);
  const climb = (axes: number[][]) => {
    let best = 0;
    for (let start = 0; start < 400; start++) {
      let u = [R() - 0.5, R() - 0.5, R() - 0.5];
      const len = Math.hypot(...u); u = u.map(x => x / len);
      for (let it = 0; it < 60; it++) {
        const s = [0, 0, 0];
        for (const m of axes) { const g = m[0] * u[0] + m[1] * u[1] + m[2] * u[2] >= 0 ? 1 : -1; for (let i = 0; i < 3; i++) s[i] += g * m[i]; }
        const l = Math.hypot(...s); u = s.map(x => x / l);
      }
      best = Math.max(best, axes.reduce((t, m) => t + Math.abs(m[0] * u[0] + m[1] * u[1] + m[2] * u[2]), 0));
    }
    return best;
  };
  for (const ax of AX_OPTIONS) close(unsteerableBound(AXES[ax]), climb(AXES[ax]), 1e-9);
  close(unsteerableBound(AXES['2']), Math.SQRT2);
  close(unsteerableBound(AXES['3']), Math.sqrt(3));
  close(unsteerableBound(AXES['6']), 1 + Math.sqrt(5));
  close(unsteerableBound(AXES['10']), 3 + Math.sqrt(5));
  // the axes sets are made of unit vectors, with no repeated or opposite pairs
  for (const ax of AX_OPTIONS) {
    const a = AXES[ax];
    for (const m of a) close(Math.hypot(...m), 1, 1e-12);
    for (let i = 0; i < a.length; i++) for (let j = i + 1; j < a.length; j++) assert.ok(Math.abs(a[i][0] * a[j][0] + a[i][1] * a[j][1] + a[i][2] * a[j][2]) < 1 - 1e-9);
  }
  assert.ok(phi > 1.618);
});

test('a local hidden state model never beats L (random hidden states and answer rules), and the best one reaches it', () => {
  const R = q.rng(5);
  for (const ax of AX_OPTIONS) {
    const axes = AXES[ax], L = unsteerableBound(axes);
    let top = 0;
    for (let t = 0; t < 4000; t++) {
      // hidden Bloch vector r with |r| <= 1, answers a_k = +-1 chosen at random or optimally
      let r = [R() - 0.5, R() - 0.5, R() - 0.5]; const len = Math.hypot(...r) / (t % 2 ? 1 : R()); r = r.map(x => x / len);
      const sum = axes.reduce((s, m) => { const a = R() < 0.5 ? 1 : -1; return s + a * (m[0] * r[0] + m[1] * r[1] + m[2] * r[2]); }, 0);
      top = Math.max(top, Math.abs(sum));
    }
    assert.ok(top <= L + 1e-9);
  }
  // the optimum: r along the best sign sum and a_k = sign(m_k . r) gives exactly L
  for (const ax of AX_OPTIONS) {
    const axes = AXES[ax]; let best = 0, bestS: number[] = [0, 0, 0];
    for (let mask = 0; mask < 1 << axes.length; mask++) {
      const s = [0, 0, 0]; axes.forEach((m, k) => { const g = (mask >> k) & 1 ? -1 : 1; for (let i = 0; i < 3; i++) s[i] += g * m[i]; });
      if (Math.hypot(...s) > best) { best = Math.hypot(...s); bestS = s; }
    }
    const r = bestS.map(x => x / best);
    close(axes.reduce((t, m) => t + Math.abs(m[0] * r[0] + m[1] * r[1] + m[2] * r[2]), 0), unsteerableBound(axes), 1e-9);
  }
});

test('steering detected by the test exactly when p > L/n; thresholds 1/sqrt2, 1/sqrt3, then below 0.54, all above 1/2', () => {
  for (const pv of P_OPTIONS) for (const ax of AX_OPTIONS) {
    const p = parseP(pv), n = +ax, L = unsteerableBound(AXES[ax]), r = out({ p: pv, axes: ax });
    assert.equal(r['This test shows steering?'], n * p > L + 1e-12 ? 'yes' : 'no');
    close(num(r['This test shows steering when p is above']), L / n);
    assert.ok(L / n > STEER_ALL_PROJECTIVE); // any finite set of axes needs more than p = 1/2
  }
  close(unsteerableBound(AXES['2']) / 2, Math.SQRT1_2);
  close(unsteerableBound(AXES['3']) / 3, 1 / Math.sqrt(3));
  // the threshold falls as axes are added
  const th = AX_OPTIONS.map(ax => unsteerableBound(AXES[ax]) / +ax);
  for (let i = 1; i < th.length; i++) assert.ok(th[i] < th[i - 1]);
});

test('CHSH with the best nontrivial spin axes is 2 sqrt2 p (hand formula E = -p a.b), above 2 exactly when p > 1/sqrt2', () => {
  for (const pv of P_OPTIONS) {
    const p = parseP(pv), r = out({ p: pv, axes: '3' });
    // Alice z and x, Bob -(z + x)/sqrt2 and -(z - x)/sqrt2: each correlator is p/sqrt2 with sign (+, +, +, -) -> 2 sqrt2 p
    const dot = (a: number[], b: number[]) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
    const a0 = [0, 0, 1], a1 = [1, 0, 0], b0 = [-Math.SQRT1_2, 0, -Math.SQRT1_2], b1 = [Math.SQRT1_2, 0, -Math.SQRT1_2];
    const S = -p * (dot(a0, b0) + dot(a0, b1) + dot(a1, b0) - dot(a1, b1));
    close(S, 2 * Math.SQRT2 * p);
    close(num(r['CHSH value with the best nontrivial spin axes']), S);
    assert.equal(r['CHSH above the local bound 2?'], S > 2 + 1e-9 ? 'yes' : 'no');
  }
});

test('Horodecki: for random settings on the Werner state, CHSH never exceeds 2 sqrt2 p (singlet correlators -p a.b)', () => {
  const R = q.rng(21);
  const rv = () => { const v = [R() - 0.5, R() - 0.5, R() - 0.5], l = Math.hypot(...v); return v.map(x => x / l); };
  const dot = (a: number[], b: number[]) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  for (let t = 0; t < 5000; t++) {
    const [a0, a1, b0, b1] = [rv(), rv(), rv(), rv()], p = R();
    const S = -p * (dot(a0, b0) + dot(a0, b1) + dot(a1, b0) - dot(a1, b1));
    assert.ok(Math.abs(S) <= 2 * Math.SQRT2 * p + 1e-9);
  }
});

test('status ladder: separable <= 1/3 < entangled only <= 1/2 < steerable; ordering of the published thresholds', () => {
  assert.ok(1 / 3 < STEER_ALL_PROJECTIVE && STEER_ALL_PROJECTIVE < BELL_LOCAL_UP_TO && BELL_LOCAL_UP_TO < BELL_VIOLATED_ABOVE && BELL_VIOLATED_ABOVE < BELL_VIOLATED_PUBLISHED_ABOVE && BELL_VIOLATED_PUBLISHED_ABOVE < Math.SQRT1_2);
  // Conservative cutoffs: published 2023 local model rounded down; violation cutoffs rounded up from the
  // published Grothendieck lower bound 1.43670 (2026, Table II(b)) and from the 2026 preprint witness.
  assert.equal(STEER_ALL_PROJECTIVE, 0.5); assert.equal(BELL_LOCAL_UP_TO, 0.6874); assert.equal(BELL_VIOLATED_ABOVE, 0.69505);
  assert.equal(BELL_VIOLATED_PUBLISHED_ABOVE, 0.6961);
  assert.ok(1 / 1.436695 < BELL_VIOLATED_PUBLISHED_ABOVE); // any value printed as 1.43670 is at least 1.436695
  const expect: Record<string, number> = { '0.2': 0, '1/3': 0, '0.4': 1, '0.5': 1, '0.6': 2, '0.6874': 2, '0.69': 3, '0.69505': 3, '0.6951': 4, '0.7': 5, '0.75': 5, '1': 5 };
  for (const pv of P_OPTIONS) assert.equal(status(parseP(pv)), expect[pv], pv);
  assert.equal(status(0.69), 3);
  assert.equal(status(0.6874), 2);
  assert.equal(status(0.6874000000001), 3); // no EPS widening past the certified displayed cutoff
  assert.equal(status(0.6875), 3); // historical roundup is not a certified local endpoint
  assert.equal(status(0.69505), 3);
  assert.equal(status(0.6950500000001), 4);
  assert.equal(status(0.6951), 4);
  assert.equal(status(0.6961), 4);
  assert.equal(status(0.6961000000001), 5);
  assert.match(out({ p: '0.6951', axes: '3' })['Where this state sits'], /preprint.*not yet peer reviewed/);
  const bound = out({p:'0.6',axes:'3'})['Bell nonlocality, projective measurements (conservative cutoffs)'];
  assert.equal(bound, 'local model guaranteed for p ≤ 0.6874; violation for p > 0.69505 from a 2026 preprint (not peer reviewed; its exact search was rerun here); peer-reviewed bound: p above about 0.6961; exact threshold unknown');
  // the lab never says Bell nonlocal for p <= 1/sqrt2 by CHSH, yet knows a violation at 0.7
  assert.equal(out({ p: '0.7', axes: '3' })['CHSH above the local bound 2?'], 'no');
  assert.equal(status(0.7), 5);
  // 'steerable with all projective measurements' agrees with p > 1/2
  for (const pv of P_OPTIONS) assert.equal(out({ p: pv, axes: '3' })['Steerable when arbitrary projective choices are allowed?'], parseP(pv) > 0.5 + 1e-12 ? 'yes' : 'no');
  // boundary states: p = 1/3 is separable, p = 1/2 is not steerable
  assert.equal(out({ p: '1/3', axes: '3' })['Entangled? (PPT test, exact for two qubits)'], 'no');
  assert.equal(out({ p: '0.5', axes: '3' })['Steerable when arbitrary projective choices are allowed?'], 'no');
});

test('p = 0.6 with 3 axes: steering shown (0.6 > 0.577) but CHSH is not violated', () => {
  const r = out({ p: '0.6', axes: '3' });
  assert.equal(r['This test shows steering?'], 'yes');
  assert.equal(r['CHSH above the local bound 2?'], 'no');
  assert.equal(r['Entangled? (PPT test, exact for two qubits)'], 'yes');
  assert.equal(out({ p: '0.6', axes: '2' })['This test shows steering?'], 'no'); // 2 axes need p > 0.707
});

test('guess: p = 0.6 is steerable yet Bell local', () => {
  assert.equal(guess.choices[guess.answer], 'Steerable, yet a local model reproduces every projective-measurement Bell test');
});

test('rejects settings outside the listed options', () => {
  for (const c of mathLab.controls) assert.throws(() => runMathLab(mathLab, { ...defaults(mathLab), [c.key]: 'invalid' }), InputError);
});

// Independent trace oracle for the sign seam, including white noise and the pure singlet.
test('matching-axis singlet correlations are negative and Bob reversal makes the steering score positive', () => {
  for (const p of [0, .6, 1]) {
    const a = (1+p)/4, b = (1-p)/4, w = -p/2;
    const rho = [[b,0,0,0],[0,a,w,0],[0,w,a,0],[0,0,0,b]].map(r=>r.map(x=>q.c(x)));
    const correlation = (P:q.Matrix, Q:q.Matrix) => {
      const prod=q.matMul(rho,q.kron(P,Q));
      const tr=prod.reduce((sum,row,i)=>q.add(sum,row[i]),q.c(0));
      close(tr.im,0,1e-15);
      return tr.re;
    };
    let raw=0,reversed=0;
    for (const P of [q.X,q.Y,q.Z]) {
      const same=correlation(P,P), opposite=correlation(P,P.map(r=>r.map(z=>q.scale(z,-1))));
      close(same,-p); close(opposite,p); raw+=same;reversed+=opposite;
      close((1+same)/2,(1-p)/2); // match probability from outcomes ±1
    }
    close(raw,-3*p); close(reversed,3*p);
    close(run(p,AXES['3']).score,reversed);
    close(run(p,AXES['3']).chsh,2*Math.SQRT2*p);
  }
});
