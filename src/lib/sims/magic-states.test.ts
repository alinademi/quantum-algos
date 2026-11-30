import test from 'node:test';
import assert from 'node:assert/strict';
import { c, abs2, add, mul, scale, apply1, cnot, norm2, inner, normalize, basis, tensor, T as Tgate, S as Sgate, H as Hgate, X, Y, Z, matVec, expi, dagger, type State } from '../quantum.ts';
import { mathLab, guess, evenWords, oddWords, acceptChance, outputError, fixedPoint, rounds, bloch1Norm, flipOverlap, distill } from './magic-states.ts';
import { runMathLab, defaults, InputError } from './math-lab.ts';

const out = (v: Record<string, string>) => Object.fromEntries(runMathLab(mathLab, v).map(r => [r.label, r.value]));
const close = (a: number, b: number, tol: number) => assert.ok(Math.abs(a - b) <= tol, `${a} != ${b}`);
const rel = (a: number, b: number, tol: number) => assert.ok(Math.abs(a - b) <= tol * Math.abs(b), `${a} != ${b}`);
const popcount = (x: number) => { let k = 0; for (; x; x &= x - 1) k++; return k; };

// ---- Bravyi and Kitaev (2005), Eqs. (35) and (36), written out directly ----
const bkAccept = (e: number) => (1 + 15 * (1 - 2 * e) ** 8) / 16;
const bkOut = (e: number) => (1 - 15 * (1 - 2 * e) ** 7 + 15 * (1 - 2 * e) ** 8 - (1 - 2 * e) ** 15) / (2 * (1 + 15 * (1 - 2 * e) ** 8));

test('weight counts of the 15-bit Hamming code from the MacWilliams identity', () => {
  // W_L1(x,y) = x^15 + 15 x^7 y^8 for the dual (simplex) code; Hamming: (1/16) W(x+y, x-y). Expand in powers of y with x = 1.
  const binom = (n: number, k: number) => { let r = 1; for (let i = 1; i <= k; i++) r = (r * (n - k + i)) / i; return Math.round(r); };
  const polyPow = (a: number[], n: number) => { let r = [1]; for (let i = 0; i < n; i++) { const s = Array(r.length + a.length - 1).fill(0); r.forEach((x, i2) => a.forEach((y, j) => { s[i2 + j] += x * y; })); r = s; } return r; };
  const plus = [1, 1], minus = [1, -1]; // x + y and x - y as polynomials in y with x = 1
  const a = polyPow(plus, 15), b = polyPow(plus, 7), d = polyPow(minus, 8);
  const bd = Array(b.length + d.length - 1).fill(0); b.forEach((x, i) => d.forEach((y, j) => { bd[i + j] += x * y; }));
  const A = Array.from({ length: 16 }, (_, w) => ((a[w] ?? 0) + 15 * (bd[w] ?? 0)) / 16);
  assert.deepEqual(A.slice(0, 4), [1, 0, 0, 35]);
  for (let w = 0; w <= 15; w++) assert.equal(evenWords[w] + oddWords[w], A[w], 'weight ' + w);
  assert.equal(A.reduce((t, x) => t + x, 0), 2048);
  for (let w = 0; w <= 15; w++) assert.equal(w % 2 === 0 ? oddWords[w] : evenWords[w], 0);
  assert.equal(binom(15, 3), 455);
});

test('acceptance and output error equal Bravyi and Kitaev Eqs. (35) and (36)', () => {
  for (const e of [1e-4, 1e-3, 0.01, 0.05, 0.1, 0.14, 0.2, 0.3]) {
    close(acceptChance(e), bkAccept(e), 1e-13);
    close(outputError(e), bkOut(e), 1e-12);
  }
});

test('leading order is 35 e^3', () => {
  for (const e of [1e-3, 1e-4]) rel(outputError(e), 35 * e ** 3, 12 * e);
  assert.ok(outputError(0.01) > 35e-6);
});

test('break-even error is about 0.141 (Bravyi and Kitaev Eq. 37) and rounds help below it, hurt above it', () => {
  const star = fixedPoint();
  assert.ok(star > 0.1405 && star < 0.1415, String(star));
  close(bkOut(star), star, 1e-12);
  assert.ok(outputError(0.14) < 0.14 && outputError(0.145) > 0.145);
  // the break-even error is below the octahedron boundary, so some magic states outside the octahedron are not distilled here
  const boundary = (1 - 1 / Math.SQRT2) / 2;
  assert.ok(star < boundary);
  close(bloch1Norm(boundary), 1, 1e-15);
});

test('Bloch sum of the noisy T state from explicit density-matrix traces', () => {
  for (const e of [0, 0.01, 0.1, 0.14644660940672627, 0.2]) {
    const t: State = matVec(Tgate, [c(Math.SQRT1_2), c(Math.SQRT1_2)]);
    const zt = matVec(Z, t);
    const ev = (m: typeof X) => { // tr(rho M) = (1-e) <t|M|t> + e <zt|M|zt>
      const mt = matVec(m, t), mz = matVec(m, zt);
      return (1 - e) * inner(t, mt).re + e * inner(zt, mz).re;
    };
    const sum = Math.abs(ev(X)) + Math.abs(ev(Y)) + Math.abs(ev(Z));
    close(sum, bloch1Norm(e), 1e-12);
    close(ev(X), (1 - 2 * e) * Math.SQRT1_2, 1e-12);
    close(ev(Y), (1 - 2 * e) * Math.SQRT1_2, 1e-12);
    close(ev(Z), 0, 1e-12);
  }
});

test('cost per output: product of 15 / acceptance chance over the rounds', () => {
  const e = 0.01, p0 = bkAccept(e), e1 = bkOut(e), p1 = bkAccept(e1);
  close(rounds(e, 2).cost, (15 / p0) * (15 / p1), 1e-9);
  rel(rounds(e, 2).err, bkOut(e1), 1e-3); // Eq. (36) cancels badly at tiny error, so only a loose relative match
  rel(rounds(e, 2).err, 35 * outputError(e) ** 3, 0.02);
  assert.equal(rounds(e, 0).cost, 1);
  assert.equal(rounds(e, 0).err, e);
});

// ---- Full 15-qubit state-vector check of the protocol (branch with all Z checks +1) ----
const dim = 1 << 15, root = 2 ** -7.5;
const hRows = [0, 1, 2, 3].map(j => { let r = 0; for (let p = 1; p <= 15; p++) if ((p >> j) & 1) r |= 1 << (p - 1); return r; });
const pairRows: number[] = [];
for (let a = 0; a < 4; a++) for (let b = a + 1; b < 4; b++) { let r = 0; for (let p = 1; p <= 15; p++) if (((p >> a) & 1) && ((p >> b) & 1)) r |= 1 << (p - 1); pairRows.push(r); }
const zGens = [...hRows, ...pairRows]; // the ten Z-type checks of the [[15,1,3]] code
const sign = (m: number, x: number) => (popcount(m & x) % 2 ? -1 : 1);
function runPattern(u: number) {
  // |A_u> = Z^u (|A_0>)^{x15}, A_0 = (|0> + e^{i pi/4}|1>)/sqrt2. Amplitude of |x> = 2^(-15/2) e^{i pi wt(x)/4} (-1)^{u.x}
  const re = new Float64Array(dim), im = new Float64Array(dim);
  for (let x = 0; x < dim; x++) {
    const ph = (Math.PI / 4) * popcount(x), s = sign(u, x);
    re[x] = root * s * Math.cos(ph); im[x] = root * s * Math.sin(ph);
  }
  // project every Z-type check onto +1
  for (const g of zGens) for (let x = 0; x < dim; x++) { const f = (1 + sign(g, x)) / 2; re[x] *= f; im[x] *= f; }
  let n = 0; for (let x = 0; x < dim; x++) n += re[x] * re[x] + im[x] * im[x];
  const expectX = (h: number) => { let s = 0; for (let x = 0; x < dim; x++) s += re[x] * re[x ^ h] + im[x] * im[x ^ h]; return s / n; };
  const checks = hRows.map(expectX);
  // logical operators: X^ = X on all, Y^ = Y on all, Z^ = - Z on all
  const all = dim - 1;
  const xl = expectX(all);
  let zl = 0; for (let x = 0; x < dim; x++) zl += -sign(all, x) * (re[x] * re[x] + im[x] * im[x]); zl /= n;
  // Y^ = (-i)(-1)^wt(x) |x ^ all>: <psi|Y^|psi> = sum conj(psi[x^all]) * (-i)(-1)^wt(x) psi[x]
  let yr = 0;
  for (let x = 0; x < dim; x++) {
    const f = sign(all, x); // (-1)^wt(x)
    const pr = re[x], pi = im[x]; // psi[x]
    const mr = pi * f, mi = -pr * f; // (-i) * psi[x] * f
    yr += re[x ^ all] * mr + im[x ^ all] * mi;
  }
  return { n, checks, bloch: [xl, yr / n, zl] };
}

test('state-vector protocol: accepted exactly for Hamming words; output wrong exactly for odd weight', () => {
  const patterns: number[] = [0];
  let seed = 12345;
  const rnd = () => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed; };
  const hamming: number[] = [];
  for (let u = 1; u < dim; u++) if (hRows.every(r => popcount(r & u) % 2 === 0)) hamming.push(u);
  assert.equal(hamming.length, 2047);
  hamming.filter(u => popcount(u) === 3).forEach(u => patterns.push(u)); // all 35 weight-3 words
  for (let i = 0; i < 90; i++) patterns.push(hamming[rnd() % hamming.length]);
  for (let i = 0; i < 120; i++) patterns.push(rnd() % dim);
  for (let q = 0; q < 15; q++) patterns.push(1 << q); // single errors
  let accepted = 0, rejected = 0;
  for (const u of patterns) {
    const r = runPattern(u);
    assert.ok(r.n > 0);
    const synd = hRows.map(h => (popcount(h & u) % 2 ? -1 : 1));
    r.checks.forEach((v, j) => close(v, synd[j], 1e-9));
    if (synd.every(s => s === 1)) {
      accepted++;
      const sgn = popcount(u) % 2 ? -1 : 1;
      close(r.bloch[0], sgn * Math.SQRT1_2, 1e-9);
      close(r.bloch[1], sgn * Math.SQRT1_2, 1e-9);
      close(r.bloch[2], 0, 1e-9);
    } else rejected++;
  }
  assert.ok(accepted > 100 && rejected > 100, accepted + ' ' + rejected);
});

// ---- Injection of T with a magic state: CNOT from data to magic qubit, measure the magic qubit ----
test('injection: outcome 0 gives T psi, outcome 1 gives T-dagger psi, fixed by S; a Z error in the magic state stays a Z error', () => {
  const psi: State = [c(3 / 5), c(0, 4 / 5)];
  const ideal = matVec(Tgate, psi), idealDag = matVec(dagger(Tgate), psi);
  const w = expi(Math.PI / 4);
  const magicGood: State = [c(Math.SQRT1_2), mul(c(Math.SQRT1_2), w)];
  const magicBad: State = [c(Math.SQRT1_2), mul(c(-Math.SQRT1_2), w)]; // Z|T>
  const overlap = (a: State, b: State) => abs2(inner(a, b));
  for (const [magic, flipped] of [[magicGood, false], [magicBad, true]] as const) {
    const s = cnot(tensor(psi, magic), 0, 1, 2); // index = 2 * data + magic
    for (const outcome of [0, 1]) {
      const pieces: State = [s[outcome], s[2 + outcome]];
      const p = norm2(pieces);
      close(p, 0.5, 1e-12);
      const data = pieces.map(a => scale(a, 1 / Math.sqrt(p)));
      const raw = flipped ? matVec(Z, outcome === 0 ? ideal : idealDag) : outcome === 0 ? ideal : idealDag;
      close(overlap(data, raw), 1, 1e-12);
      const fixed = outcome === 1 ? matVec(Sgate, data) : data;
      close(overlap(fixed, flipped ? matVec(Z, ideal) : ideal), 1, 1e-12);
    }
  }
  close(flipOverlap(9 / 25, 16 / 25), 49 / 625, 1e-15);
  close(overlap(ideal, matVec(Z, ideal)), 49 / 625, 1e-12);
});

test('lab rows for every setting and guess', () => {
  let cases: Record<string, string>[] = [{}];
  for (const ctl of mathLab.controls) cases = cases.flatMap(v => ctl.options!.map(o => ({ ...v, [ctl.key]: o.value })));
  for (const v of cases) {
    const r = out(v), d = distill(v.error, Number(v.rounds));
    assert.ok(r['Error chance after the chosen rounds'].length > 0);
    assert.equal(d.err <= 0.5 + 1e-12, true);
    assert.ok(Number(v.rounds) === 0 ? r['Chance that the last round passes its checks'] === 'No rounds yet' : true);
  }
  assert.equal(guess.choices[guess.answer], 'About 0.003% (a few times 10⁻⁵)');
  assert.ok(outputError(0.01) > 1e-5 && outputError(0.01) < 1e-4);
  assert.match(out({ error: '0.145', rounds: '1' })['Raw input: Bloch sum |x| + |y| + |z| (stabilizer octahedron: at most 1)'], /outside/);
  assert.match(out({ error: '0.2', rounds: '1' })['Raw input: Bloch sum |x| + |y| + |z| (stabilizer octahedron: at most 1)'], /inside/);
  for (const ctl of mathLab.controls) assert.throws(() => runMathLab(mathLab, { ...defaults(mathLab), [ctl.key]: 'x' }), InputError);
});
