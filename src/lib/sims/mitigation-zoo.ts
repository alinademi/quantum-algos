// Three mitigation methods on one two-qubit toy: symmetry check with post-selection (McArdle et al. 2019, Bonet-Monroig et al. 2018),
// virtual distillation (Huggins et al. 2021, Koczor 2021) and Clifford data regression (Czarnik et al. 2021).
// Toy: the energy <H> of H = (XX + YY)/2 + (Z1 - Z2)/2, a two-site hopping model with ground energy -sqrt2. Circuit on |00>:
//   RY(a) on qubit 1, X on qubit 2, CNOT(1 -> 2), RZ(b) on qubit 1.
// The state is cos(a/2)|01> + sin(a/2) e^(ib)|10>, which has parity Z1 Z2 = -1 and H keeps that parity. Ideal <H> = cos a + sin a cos b.
// Target a = b = 3 pi/4: ideal energy -1.2071. Noise follows every gate, on the qubits it touched.
// CDR training circuits: the same circuit with a and b each set to pi/2 or pi (all Clifford), simulated without noise for the exact value.
import { makeGuess } from '../guess.ts';
import { defaults, runMathLab, InputError, type MathLab } from './math-lab.ts';
import { c, X, Y, Z, I, RX, RY, RZ, matMul, dagger, kron, type Matrix } from '../quantum.ts';

export type NoiseKind = 'dephase' | 'depol' | 'damp' | 'coh';
export type MethodKind = 'symmetry' | 'vd2' | 'vd3' | 'cdr';

export const A_TARGET = 3 * Math.PI / 4, B_TARGET = 3 * Math.PI / 4;
export const strengthOptions = ['0.02', '0.05', '0.1'] as const;
export const noises: { value: NoiseKind; label: string }[] = [
  { value: 'dephase', label: 'Dephasing: a Z flip with chance p after each gate' },
  { value: 'depol', label: 'Depolarizing with strength p after each gate' },
  { value: 'damp', label: 'Amplitude damping with strength p after each gate' },
  { value: 'coh', label: 'Coherent: a rotation of angle p (radians) about X after each gate' },
];
export const methods: { value: MethodKind; label: string }[] = [
  { value: 'symmetry', label: 'Symmetry check: keep runs with parity −1' },
  { value: 'vd2', label: 'Virtual distillation with 2 copies' },
  { value: 'vd3', label: 'Virtual distillation with 3 copies' },
  { value: 'cdr', label: 'Clifford data regression' },
];

const zero = (n: number): Matrix => Array.from({ length: n }, () => Array.from({ length: n }, () => c(0)));
const add = (a: Matrix, b: Matrix, k = 1): Matrix => a.map((r, i) => r.map((x, j) => c(x.re + k * b[i][j].re, x.im + k * b[i][j].im)));
const scale = (a: Matrix, k: number): Matrix => a.map(r => r.map(x => c(k * x.re, k * x.im)));
const sandwich = (u: Matrix, rho: Matrix) => matMul(matMul(u, rho), dagger(u));
const trace = (m: Matrix) => m.reduce((s, r, i) => s + r[i].re, 0);
const on = (q: number, u: Matrix) => (q === 0 ? kron(u, I) : kron(I, u));
const cnot: Matrix = [[1, 0, 0, 0], [0, 1, 0, 0], [0, 0, 0, 1], [0, 0, 1, 0]].map(r => r.map(x => c(x)));

export const hamiltonian = (): Matrix => add(scale(add(kron(X, X), kron(Y, Y)), 0.5), scale(add(on(0, Z), on(1, Z), -1), 0.5));
export const parityProjector = (): Matrix => scale(add(kron(I, I), kron(Z, Z), -1), 0.5); // projector on Z1 Z2 = -1

/** Noise on qubit q after a gate, strength p. */
export function noise(rho: Matrix, q: number, kind: NoiseKind, p: number): Matrix {
  if (p === 0) return rho;
  if (kind === 'coh') return sandwich(on(q, RX(p)), rho);
  if (kind === 'dephase') return add(scale(rho, 1 - p), sandwich(on(q, Z), rho), p);
  if (kind === 'damp') {
    const k0: Matrix = [[c(1), c(0)], [c(0), c(Math.sqrt(1 - p))]], k1: Matrix = [[c(0), c(Math.sqrt(p))], [c(0), c(0)]];
    return add(sandwich(on(q, k0), rho), sandwich(on(q, k1), rho));
  }
  return depol(rho, q, p);
}
function depol(rho: Matrix, q: number, p: number): Matrix {
  // (1 - p) rho + p (I/2 on qubit q) tensor the rest: (1 - 3p/4) rho + (p/4)(X rho X + Y rho Y + Z rho Z)
  let out = scale(rho, 1 - 3 * p / 4);
  for (const P of [X, Y, Z]) out = add(out, sandwich(on(q, P), rho), p / 4);
  return out;
}

/** The noisy output state of the circuit with angles a and b. */
export function circuit(a: number, b: number, kind: NoiseKind, p: number): Matrix {
  let rho = zero(4); rho[0][0] = c(1);
  rho = noise(sandwich(on(0, RY(a)), rho), 0, kind, p);
  rho = noise(sandwich(on(1, X), rho), 1, kind, p);
  rho = sandwich(cnot, rho);
  rho = noise(noise(rho, 0, kind, p), 1, kind, p);
  rho = noise(sandwich(on(0, RZ(b)), rho), 0, kind, p);
  return rho;
}

const expect = (o: Matrix, rho: Matrix) => trace(matMul(o, rho));
const power = (rho: Matrix, m: number): Matrix => { let r = rho; for (let k = 1; k < m; k++) r = matMul(r, rho); return r; };

/** Virtual distillation: tr(O rho^M) / tr(rho^M), the expectation in the state rho^M / tr(rho^M). */
export function distill(rho: Matrix, o: Matrix, m: number): number {
  const rm = power(rho, m);
  return expect(o, rm) / trace(rm);
}

/** Expectation in the dominant eigenvector of rho, found by squaring and renormalizing 12 times (power 4096). */
export function dominantValue(rho: Matrix, o: Matrix): number {
  let r = rho;
  for (let k = 0; k < 12; k++) { const sq = matMul(r, r); r = scale(sq, 1 / trace(sq)); }
  return expect(o, r);
}

/** Least squares line exact = a1 * noisy + a2. */
export function fitLine(xs: number[], ys: number[]): { a1: number; a2: number } {
  const n = xs.length, sx = xs.reduce((s, v) => s + v, 0), sy = ys.reduce((s, v) => s + v, 0);
  const sxx = xs.reduce((s, v) => s + v * v, 0), sxy = xs.reduce((s, v, i) => s + v * ys[i], 0);
  const a1 = (n * sxy - sx * sy) / (n * sxx - sx * sx);
  return { a1, a2: (sy - a1 * sx) / n };
}
export const trainingAngles: [number, number][] = [[Math.PI / 2, Math.PI / 2], [Math.PI / 2, Math.PI], [Math.PI, Math.PI / 2], [Math.PI, Math.PI]];

export function zoo(method: string, noiseKind: string, strength: string) {
  const m = methods.find(x => x.value === method), nz = noises.find(x => x.value === noiseKind);
  if (!m || !nz || !strengthOptions.some(s => s === strength)) throw new InputError('Choose a listed method, noise and strength.');
  const p = Number(strength), H = hamiltonian();
  const ideal = expect(H, circuit(A_TARGET, B_TARGET, 'dephase', 0));
  const rho = circuit(A_TARGET, B_TARGET, nz.value, p);
  const raw = expect(H, rho);
  const base = { method: m.value, noise: nz.value, p, ideal, raw };
  if (m.value === 'symmetry') {
    const Pi = parityProjector(), kept = trace(matMul(Pi, rho));
    return { ...base, mitigated: expect(H, matMul(matMul(Pi, rho), Pi)) / kept, kept };
  }
  if (m.value === 'vd2' || m.value === 'vd3') {
    const M = m.value === 'vd2' ? 2 : 3;
    return { ...base, mitigated: distill(rho, H, M), copies: M, purity: trace(power(rho, 2)), floor: dominantValue(rho, H) };
  }
  const noisy = trainingAngles.map(([a, b]) => expect(H, circuit(a, b, nz.value, p)));
  const exact = trainingAngles.map(([a, b]) => expect(H, circuit(a, b, nz.value, 0)));
  const { a1, a2 } = fitLine(noisy, exact);
  return { ...base, mitigated: a1 * raw + a2, noisy, exact, a1, a2 };
}

const f6 = (x: number) => (Math.abs(x) < 5e-7 ? 0 : x).toFixed(6);
const noiseText: Record<NoiseKind, string> = {
  dephase: 'dephasing, a Z flip with chance p after each gate',
  depol: 'depolarizing with strength p after each gate',
  damp: 'amplitude damping with strength p after each gate',
  coh: 'a coherent rotation of angle p about X after each gate',
};

export const mathLab: MathLab = {
  controls: [
    { key: 'method', label: 'Method', initial: 'symmetry', options: methods.map(x => ({ value: x.value, label: x.label })) },
    { key: 'noise', label: 'Noise', initial: 'depol', options: noises.map(x => ({ value: x.value, label: x.label })) },
    { key: 'strength', label: 'Strength p (chance, or angle in radians for coherent noise)', initial: '0.05', options: strengthOptions.map(s => ({ value: s, label: s })) },
  ],
  run: ({ method, noise: nk, strength }) => {
    const r = zoo(method, nk, strength);
    const rows = [
      { label: 'Toy', value: 'Two qubits in the state cos(3π/8)|01⟩ + sin(3π/8) e^(i3π/4)|10⟩. Energy H = (XX + YY)/2 + (Z₁ − Z₂)/2, ground energy −1.4142.' },
      { label: 'Noise', value: noiseText[r.noise] + ', p = ' + strength },
      { label: 'Ideal ⟨H⟩', value: f6(r.ideal) },
      { label: 'Unmitigated ⟨H⟩', value: f6(r.raw) },
      { label: 'Unmitigated error', value: f6(r.raw - r.ideal) },
    ];
    if ('kept' in r) rows.push(
      { label: 'Fraction of runs that pass the parity check', value: f6(r.kept) },
      { label: 'Shot overhead 1 / fraction kept', value: f6(1 / r.kept) });
    else if ('copies' in r) rows.push(
      { label: 'Copies of the state and qubits used', value: r.copies + ' copies of a 2-qubit state, ' + 2 * r.copies + ' qubits' },
      { label: 'Purity tr ρ² of the noisy state', value: f6(r.purity) },
      { label: 'Limit of many copies, dominant eigenvector of ρ (computed with power 4096)', value: f6(r.floor) });
    else rows.push(
      { label: 'Training circuits (angles π/2 or π), noisy values', value: r.noisy.map(f6).join(', ') },
      { label: 'Training circuits, exact values', value: r.exact.map(f6).join(', ') },
      { label: 'Fit: exact = a × noisy + b', value: 'a = ' + f6(r.a1) + ', b = ' + f6(r.a2) });
    rows.push(
      { label: 'Mitigated ⟨H⟩', value: f6(r.mitigated) },
      { label: 'Mitigated error', value: f6(r.mitigated - r.ideal) },
      { label: 'Precision', value: 'Exact expected values, rounded to six decimal places. No shots are drawn.' });
    return rows;
  },
};

const choices = ['Much closer to the ideal', 'A little closer to the ideal', 'The same as the unmitigated value, because no run is discarded', 'Farther from the ideal'] as const;
const g = zoo('symmetry', 'dephase', '0.1');
const ratio = Math.abs(g.mitigated - g.ideal) / Math.abs(g.raw - g.ideal);
const answer = ratio < 0.5 ? 0 : ratio < 1 - 1e-9 ? 1 : ratio <= 1 + 1e-9 ? 2 : 3;
export const guess = makeGuess({
  question: 'Each gate is followed by dephasing: a Z flip with chance 0.1. You measure the parity Z₁Z₂, which the ideal state fixes at −1, and keep only runs that pass. How does the energy of the kept runs compare with the energy of all runs?',
  choices, answer,
  why: 'Choose "Symmetry check", "Dephasing" and p = 0.1. A Z flip commutes with the parity check, so the check never fires: the fraction kept is 1 and the energy is unchanged. A check only catches errors that break the symmetry.',
});

export { defaults, runMathLab };
