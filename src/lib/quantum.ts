// Core quantum math for every simulator on the site. One place, tested in quantum.test.ts.
// Conventions:
// - A state on n qubits is an array of 2^n complex amplitudes.
// - Basis index bits read left to right as qubit 0, 1, ..., n-1: index 0b10 on 2 qubits is |10>, qubit 0 is 1.
// - Probabilities follow the Born rule: p(i) = |amplitude_i|^2.

export type C = { re: number; im: number };
export type State = C[];
export type Matrix = C[][];

export const c = (re: number, im = 0): C => ({ re, im });
export const add = (a: C, b: C): C => c(a.re + b.re, a.im + b.im);
export const sub = (a: C, b: C): C => c(a.re - b.re, a.im - b.im);
export const mul = (a: C, b: C): C => c(a.re * b.re - a.im * b.im, a.re * b.im + a.im * b.re);
export const scale = (a: C, k: number): C => c(a.re * k, a.im * k);
export const conj = (a: C): C => c(a.re, -a.im);
export const abs2 = (a: C): number => a.re * a.re + a.im * a.im;
export const abs = (a: C): number => Math.sqrt(abs2(a));
export const arg = (a: C): number => Math.atan2(a.im, a.re);
const S2 = Math.SQRT1_2;
/** e^{i theta}. Preserve exact cardinal and diagonal values for modest exact multiples of π/4;
 * do not snap nearby angles or genuine small probabilities to zero. */
export const expi = (theta: number): C => {
  const octant = Math.round(theta / (Math.PI / 4));
  if (Math.abs(octant) <= 32 && theta === octant * (Math.PI / 4)) {
    const k = ((octant % 8) + 8) % 8;
    return c([1,S2,0,-S2,-1,-S2,0,S2][k], [0,S2,1,S2,0,-S2,-1,-S2][k]);
  }
  return c(Math.cos(theta), Math.sin(theta));
};

// ---- States
export const basis = (n: number, index: number): State => {
  if (!Number.isInteger(n) || n < 0 || n > 30 || !Number.isInteger(index) || index < 0 || index >= 2 ** n)
    throw new RangeError('basis: invalid qubit count or basis index');
  return Array.from({ length: 2 ** n }, (_, i) => c(i === index ? 1 : 0));
};
export const ket0 = (): State => [c(1), c(0)];
export const ket1 = (): State => [c(0), c(1)];
export const plus = (): State => [c(S2), c(S2)];
export const minus = (): State => [c(S2), c(-S2)];
/** cos(theta/2)|0> + e^{i phi} sin(theta/2)|1>, the point (theta, phi) on the Bloch sphere. */
export const fromBloch = (theta: number, phi: number): State => { const h = expi(theta / 2); return [c(h.re), scale(expi(phi), h.im)]; };

export const norm2 = (s: State): number => s.reduce((t, a) => t + abs2(a), 0);
export const normalize = (s: State): State => {
  const k = Math.sqrt(norm2(s));
  if (!(k > 0) || !Number.isFinite(k)) throw new RangeError('invalid or zero vector');
  return s.map((a) => scale(a, 1 / k));
};
/** <a|b> */
export const inner = (a: State, b: State): C => {
  if (a.length !== b.length) throw new RangeError('inner: incompatible dimensions');
  return a.reduce((t, x, i) => add(t, mul(conj(x), b[i])), c(0));
};
export const tensor = (a: State, b: State): State => a.flatMap((x) => b.map((y) => mul(x, y)));
/** Born probabilities for a normalized state. For an unnormalized vector these are raw squared weights. */
export const probs = (s: State): number[] => s.map(a => { const p = abs2(a); return p > 1 && p <= 1 + 1e-12 ? 1 : p; });

// ---- Gates (2x2 unless named otherwise)
export const I: Matrix = [[c(1), c(0)], [c(0), c(1)]];
export const X: Matrix = [[c(0), c(1)], [c(1), c(0)]];
export const Y: Matrix = [[c(0), c(0, -1)], [c(0, 1), c(0)]];
export const Z: Matrix = [[c(1), c(0)], [c(0), c(-1)]];
export const H: Matrix = [[c(S2), c(S2)], [c(S2), c(-S2)]];
export const S: Matrix = [[c(1), c(0)], [c(0), c(0, 1)]];
export const T: Matrix = [[c(1), c(0)], [c(0), expi(Math.PI / 4)]];
export const P = (phi: number): Matrix => [[c(1), c(0)], [c(0), expi(phi)]];
export const RX = (t: number): Matrix => { const h = expi(t / 2); return [[c(h.re), c(0, -h.im)], [c(0, -h.im), c(h.re)]]; };
export const RY = (t: number): Matrix => { const h = expi(t / 2); return [[c(h.re), c(-h.im)], [c(h.im), c(h.re)]]; };
export const RZ = (t: number): Matrix => [[expi(-t / 2), c(0)], [c(0), expi(t / 2)]];

export const matVec = (m: Matrix, s: State): State => {
  if (m.some(row => row.length !== s.length)) throw new RangeError('matVec: incompatible dimensions');
  return m.map((row) => row.reduce((t, x, j) => add(t, mul(x, s[j])), c(0)));
};
export const matMul = (a: Matrix, b: Matrix): Matrix => {
  if (!b.length || a.some(row => row.length !== b.length) || b.some(row => row.length !== b[0].length)) throw new RangeError('matMul: incompatible dimensions');
  return a.map((row) => b[0].map((_, j) => row.reduce((t, x, k) => add(t, mul(x, b[k][j])), c(0))));
};
export const dagger = (m: Matrix): Matrix => m[0].map((_, j) => m.map((row) => conj(row[j])));
export const kron = (a: Matrix, b: Matrix): Matrix =>
  a.flatMap((ra) => b.map((rb) => ra.flatMap((x) => rb.map((y) => mul(x, y)))));

const bit = (i: number, q: number, n: number) => (i >> (n - 1 - q)) & 1;

const validWire = (q: number, n: number) => Number.isInteger(q) && q >= 0 && q < n;
const finiteComplex = (a: C) => Number.isFinite(a?.re) && Number.isFinite(a?.im);
function validateGateInput(s: State, u: Matrix, q: number, n: number) {
  if (!Number.isInteger(n) || n < 1 || n > 30 || s.length !== 2 ** n || !validWire(q,n)) throw new RangeError('invalid state dimension or wire');
  const mass = norm2(s);
  if (!(mass > 0) || !Number.isFinite(mass) || !s.every(finiteComplex)) throw new RangeError('invalid or zero state');
  if (u.length !== 2 || u.some(r => r.length !== 2 || !r.every(finiteComplex))) throw new RangeError('invalid 2x2 matrix');
}

/** Apply a 2x2 gate u to qubit q of an n-qubit state. */
export function apply1(s: State, u: Matrix, q: number, n = Math.log2(s.length)): State {
  validateGateInput(s,u,q,n);
  const out = s.map(() => c(0));
  const m = 1 << (n - 1 - q);
  for (let i = 0; i < s.length; i++) {
    if (i & m) continue;
    const a = s[i], b = s[i | m];
    out[i] = add(mul(u[0][0], a), mul(u[0][1], b));
    out[i | m] = add(mul(u[1][0], a), mul(u[1][1], b));
  }
  return out;
}

/** Apply a 2x2 gate u to qubit t only where every control qubit is 1. */
export function controlled(s: State, u: Matrix, controls: number[], t: number, n = Math.log2(s.length)): State {
  if (controls.some(q => !validWire(q,n) || q === t) || new Set(controls).size !== controls.length) throw new RangeError('invalid or repeated control wire');
  const ones = (i: number) => controls.every((q) => bit(i, q, n) === 1);
  const full = apply1(s, u, t, n);
  return s.map((a, i) => (ones(i) ? full[i] : a));
}
export const cnot = (s: State, control: number, target: number, n?: number) => controlled(s, X, [control], target, n);

// ---- Measurement
/** Born weight on q=1; a probability only when s is normalized. measureQubit uses relative weights. */
export const probOne = (s: State, q: number, n = Math.log2(s.length)) => {
  if (!Number.isInteger(n) || n < 1 || n > 30 || s.length !== 2 ** n || !validWire(q,n)) throw new RangeError('invalid state dimension or wire');
  return s.reduce((t, a, i) => t + (bit(i, q, n) ? abs2(a) : 0), 0);
};

/** Measure qubit q: samples relative Born weights of a finite, nonzero vector, then renormalizes the selected branch. */
export function measureQubit(s: State, q: number, rand: () => number, n = Math.log2(s.length)): { result: 0 | 1; state: State } {
  // Sum each branch on its own: a branch with no amplitude has chance exactly 0 and is never picked.
  const p1 = probOne(s, q, n), p0 = s.reduce((t, a, i) => t + (bit(i, q, n) ? 0 : abs2(a)), 0);
  if (!(p0 + p1 > 0) || !Number.isFinite(p0 + p1)) throw new RangeError('measureQubit: invalid or zero state');
  const u = rand();
  if (!Number.isFinite(u) || u < 0 || u >= 1) throw new RangeError('measureQubit: random value must be in [0,1)');
  const result = p1 === 0 ? 0 : p0 === 0 ? 1 : u * (p0 + p1) < p1 ? 1 : 0;
  return { result, state: normalize(s.map((a, i) => (bit(i, q, n) === result ? a : c(0)))) };
}

/** Draw one basis index from a probability list. */
export function draw(p: number[], rand: () => number): number {
  if (p.some(x => !Number.isFinite(x) || x < -1e-12 || x > 1 + 1e-12) || Math.abs(p.reduce((a,b)=>a+b,0)-1) > 1e-10)
    throw new RangeError('draw: invalid probability distribution');
  let r = rand();
  if (!Number.isFinite(r) || r < 0 || r >= 1) throw new RangeError('draw: random value must be in [0,1)');
  // Repair only accepted roundoff; sample proportionally to the clamped weights.
  const weights = p.map(x => Math.max(0, Math.min(1, x)));
  r *= weights.reduce((a,b) => a+b, 0);
  for (let i = 0; i < weights.length; i++) { r -= weights[i]; if (r < 0 && weights[i] > 0) return i; }
  // Rounding left the chances a hair under 1: fall back to the last outcome that can happen, never a zero-chance one.
  for (let i = weights.length - 1; i >= 0; i--) if (weights[i] > 0) return i;
  throw new Error('draw: no outcome has a chance above 0');
}

/** Counts of each basis index over many shots. */
export const sample = (p: number[], shots: number, rand: () => number): number[] => {
  if (!Number.isSafeInteger(shots) || shots < 0) throw new RangeError('sample: shot count must be a nonnegative safe integer');
  const counts = p.map(() => 0);
  for (let k = 0; k < shots; k++) counts[draw(p, rand)]++;
  return counts;
};

/** Small seeded random generator (mulberry32), so a page can replay the same shots. */
export function rng(seed = 1): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// ---- One qubit on the Bloch sphere
/** Bloch vector (x, y, z) of a one-qubit pure state. Global phase does not change it. */
export function bloch(s: State): [number, number, number] {
  const [a, b] = s;
  const ab = mul(conj(a), b);
  return [2 * ab.re, 2 * ab.im, abs2(a) - abs2(b)];
}

/** Label like "|01>" for basis index i on n qubits. */
export const label = (i: number, n: number) => '|' + i.toString(2).padStart(n, '0') + '⟩';
