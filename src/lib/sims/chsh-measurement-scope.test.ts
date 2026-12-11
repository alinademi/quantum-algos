import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import * as q from '../quantum.ts';
import { chsh, mathLab as tsirelsonLab } from './tsirelson.ts';
import { AXES, run, mathLab as steeringLab } from './steering.ts';
import { runMathLab, defaults } from './math-lab.ts';

const close = (a: number, b: number, tol = 1e-11) => assert.ok(Math.abs(a - b) <= tol, `${a} != ${b}`);
const add = (A: q.Matrix, B: q.Matrix) => A.map((row, i) => row.map((x, j) => q.add(x, B[i][j])));
const scale = (A: q.Matrix, a: number) => A.map(row => row.map(x => q.scale(x, a)));
const trace = (A: q.Matrix) => A.reduce((s, row, i) => s + row[i].re, 0);
const proj = (s: q.State) => s.map(x => s.map(y => q.mul(x, q.conj(y))));
const plus = [q.c(Math.SQRT1_2), q.c(0), q.c(0), q.c(Math.SQRT1_2)];
const singlet = [q.c(0), q.c(Math.SQRT1_2), q.c(-Math.SQRT1_2), q.c(0)];
const density = (s: q.State, p: number) => add(scale(proj(s), p), scale(q.kron(q.I, q.I), (1 - p) / 4));
const score = (rho: q.Matrix, A: q.Matrix, C: q.Matrix, B: q.Matrix, D: q.Matrix) => {
  const E = (a: q.Matrix, b: q.Matrix) => trace(q.matMul(rho, q.kron(a, b)));
  return E(A, B) + E(A, D) + E(C, B) - E(C, D);
};
const b0 = add(scale(q.Z, Math.SQRT1_2), scale(q.X, Math.SQRT1_2));
const b1 = add(scale(q.Z, Math.SQRT1_2), scale(q.X, -Math.SQRT1_2));
const signs = [1, -1];
const settings = [q.I, q.X, q.Y, q.Z, b0, b1].flatMap(m => signs.map(s => scale(m, s)));

test('both noisy Bell families: axis maximum differs from all binary strategies below the violation threshold', () => {
  for (const [state, sign] of [[plus, 1], [singlet, -1]] as const) {
    for (const p of [0, .2, .5, .6, Math.SQRT1_2 - 1e-6, Math.SQRT1_2, Math.SQRT1_2 + 1e-6, 1]) {
      const rho = density(state, p);
      const axis = score(rho, q.Z, q.X, scale(b0, sign), scale(b1, sign));
      close(axis, 2 * Math.SQRT2 * p);
      close(score(rho, q.I, q.I, q.I, q.I), 2);
      const ceiling = Math.max(2, axis);
      let max = 0;
      for (const A of settings) for (const B of settings) for (const C of settings) for (const D of settings) {
        const s = Math.abs(score(rho, A, C, B, D));
        assert.ok(s <= ceiling + 1e-11);
        max = Math.max(max, s);
      }
      close(max, ceiling);
      assert.equal(ceiling > 2 + 1e-11, p > Math.SQRT1_2);
      close(chsh({ delta: 45, v: p }).S, 2 * Math.SQRT2 * p);
      close(run(p, AXES['3']).chsh, 2 * Math.SQRT2 * p);
    }
  }
});

test('binary contractions from unequal spectral effects dilate to reflections with the same correlator', () => {
  // A = U diag(a,b) U† and F = U diag(sqrt(1-a²),sqrt(1-b²)) U†.
  // Construct directly in the Pauli basis, including non-real Y direction.
  const spectral = (P: q.Matrix, a: number, b: number) => add(scale(q.I, (a+b)/2), scale(P, (a-b)/2));
  const dilation = (A: q.Matrix, F: q.Matrix) => [
    ...A.map((r,i) => [...r, ...F[i]]),
    ...F.map((r,i) => [...r, ...scale(A,-1)[i]]),
  ];
  const embed = (s: q.State): q.State => Array.from({length:16}, (_,i) => {
    const a = Math.floor(i/4), b=i%4;
    return a<2 && b<2 ? s[2*a+b] : q.c(0);
  });
  const spec = [[q.X, .8, -.3], [q.Y, 1, -.4], [q.Z, -.7, .2], [b0, -.9, -.1]] as const;
  const A = spec.map(([P,a,b]) => spectral(P,a,b));
  const R = spec.map(([P,a,b],i) => dilation(A[i], spectral(P,Math.sqrt(1-a*a),Math.sqrt(1-b*b))));
  for (const r of R) {
    const r2 = q.matMul(r,r);
    for (let i=0;i<4;i++) for (let j=0;j<4;j++) {
      close(r2[i][j].re, i===j ? 1:0);
      close(r2[i][j].im,0);
    }
  }
  for (const state of [plus,singlet]) {
    for (const [x,y] of [[0,2],[0,3],[1,2],[1,3]]) {
      close(q.inner(embed(state),q.matVec(q.kron(R[x],R[y]),embed(state))).re,
        q.inner(state,q.matVec(q.kron(A[x],A[y]),state)).re);
    }
    for (const p of [0,.6,Math.SQRT1_2,1]) assert.ok(Math.abs(score(density(state,p),...A as [q.Matrix,q.Matrix,q.Matrix,q.Matrix])) <= Math.max(2, 2*Math.SQRT2*p)+1e-11);
  }
});

test('lesson and lab distinguish a spin-axis optimum from all binary outcomes and state the dilation', () => {
  const file = (id: string) => readFileSync(new URL(`../../content/stops/${id}.mdx`, import.meta.url),'utf8');
  const t = file('tsirelson'), s = file('steering');
  assert.match(t,/max\(2, 2√2 v\)/);
  assert.match(t,/Hermitian contraction/);
  assert.match(t,/local dilation/);
  assert.match(s,/max\(2, 2√2 p\)/);
  assert.match(s,/spin-axis/);
  const labels = (lab: typeof tsirelsonLab) => runMathLab(lab,defaults(lab)).map(r=>r.label).join(';');
  assert.match(labels(tsirelsonLab),/Bob's spin-axis dials, best for hers/);
  assert.match(labels(steeringLab),/CHSH value with the best nontrivial spin axes/);
  assert.doesNotMatch(labels(steeringLab),/no settings do better/);
});
