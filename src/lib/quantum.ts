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
export const abs2 = (a: C): number => {
  const p=a.re*a.re+a.im*a.im;
  return p<2**-1022?Math.hypot(a.re,a.im)**2:p;
};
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

// Accumulate before rounding a subnormal projected squared norm.
function squaredMass(s:State,keep:(i:number)=>boolean):number {
  const p=s.reduce((t,a,i)=>t+(keep(i)?a.re*a.re+a.im*a.im:0),0);
  if(p>=2**-1022||!Number.isFinite(p)) return p;
  let norm=0;
  s.forEach((a,i)=>{if(keep(i)) norm=Math.hypot(norm,a.re,a.im);});
  return norm*norm;
}
export const norm2 = (s: State): number => squaredMass(s,()=>true);
// Largest real/imaginary component, not the original squared norm.
function componentScale(s: State):number {
  let m=0;
  for(let i=0;i<s.length;i++){
    const a=s[i];
    if(!Object.hasOwn(s,i)||!finiteComplex(a)) throw new RangeError('invalid finite dense vector');
    m=Math.max(m,Math.abs(a.re),Math.abs(a.im));
  }
  if(m===0) throw new RangeError('zero or empty vector');
  return m;
}
export const normalize = (s: State): State => {
  const m=componentScale(s);
  const a=s.map(z=>c(z.re/m,z.im/m));
  const k=Math.sqrt(norm2(a));
  // Normalizing a subnormal scaled component in two divisions may round it
  // to zero even if the final value is representable. Use a single division
  // when the original norm is finite normal, or divide the small numerator
  // by k first if the original norm would overflow.
  const norm=m*k;
  const unit=(x:number,y:number)=>{
    if(Math.abs(y)<2**-1022 && x!==0 && m>=2**-1022)
      return Number.isFinite(norm)?x/norm:(x/k)/m;
    return y/k;
  };
  return s.map((z,i)=>c(unit(z.re,a[i].re),unit(z.im,a[i].im)));
};
/** <a|b> */
export const inner = (a: State, b: State): C => {
  if (a.length !== b.length) throw new RangeError('inner: incompatible dimensions');
  return a.reduce((t, x, i) => add(t, mul(conj(x), b[i])), c(0));
};
export const tensor = (a: State, b: State): State => a.flatMap((x) => b.map((y) => mul(x, y)));
/** Raw binary64 squared Born weights (probabilities only for a normalized state).
 * Very large or very small weights can overflow or underflow the representation. */
export const probs = (s: State): number[] => s.map(abs2);
/** Normalized-state readout only: repair the established tiny excess above one.
 * Do not use this for raw weights of unnormalized vectors or projections. */
export const readoutProbs = (s:State):number[] => probs(s).map(p=>p>1&&p<=1+1e-12?1:p);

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
  return squaredMass(s,i=>!!bit(i,q,n));
};

/** Measure qubit q: samples relative Born weights of a finite, nonzero vector, then renormalizes the selected branch. */
export function measureQubit(s: State, q: number, rand: () => number, n = Math.log2(s.length)): { result: 0 | 1; state: State } {
  if (!Number.isInteger(n) || n < 1 || n > 30 || s.length !== 2 ** n || !validWire(q,n)) throw new RangeError('invalid state dimension or wire');
  const m=componentScale(s);
  let p0=0,p1=0,n0=0,n1=0,has0=false,has1=false;
  for(let i=0;i<s.length;i++){
    const a=s[i],weight=abs2(c(a.re/m,a.im/m)),nonzero=a.re!==0||a.im!==0;
    if(bit(i,q,n)){p1+=weight;n1=Math.hypot(n1,a.re/m,a.im/m);has1 ||= nonzero;}
    else{p0+=weight;n0=Math.hypot(n0,a.re/m,a.im/m);has0 ||= nonzero;}
  }
  const u=rand();
  if (!Number.isFinite(u) || u < 0 || u >= 1) throw new RangeError('measureQubit: random value must be in [0,1)');
  // A positive branch whose relative weight underflows still wins at u=0;
  // exact-zero branches never win. Normalize the original selected vector.
  // For a subnormal relative squared mass, compare norms rather than rounded
  // squares (sqrt(u)*sqrt(p0+p1) < sqrt(p1) is equivalent in exact arithmetic).
  const wins = p1<2**-1022 ? Math.sqrt(u)*Math.hypot(n0,n1)<n1 : u*(p0+p1)<p1;
  const result:0|1=!has1?0:!has0||u===0?1:wins?1:0;
  return { result, state: normalize(s.map((a, i) => (bit(i, q, n) === result ? a : c(0)))) };
}

// Validate and repair endpoint roundoff once, including for zero shots.
function samplingWeights(p:number[]):number[] {
  if(!p.length) throw new RangeError('draw: empty probability distribution');
  let mass=0;
  for(let i=0;i<p.length;i++){
    const x=p[i];
    if(!Object.hasOwn(p,i)||!Number.isFinite(x)||x < -1e-12||x > 1+1e-12)
      throw new RangeError('draw: invalid probability distribution');
    mass+=x;
  }
  if(Math.abs(mass-1)>1e-10) throw new RangeError('draw: invalid probability distribution');
  return p.map(x=>Math.max(0,Math.min(1,x)));
}
function drawWeights(weights:number[], mass:number, rand:()=>number):number {
  let r = rand();
  if (!Number.isFinite(r) || r < 0 || r >= 1) throw new RangeError('draw: random value must be in [0,1)');
  r *= mass;
  for (let i = 0; i < weights.length; i++) { r -= weights[i]; if (r < 0 && weights[i] > 0) return i; }
  // Rounding left the chances a hair under 1: fall back to the last outcome that can happen, never a zero-chance one.
  for (let i = weights.length - 1; i >= 0; i--) if (weights[i] > 0) return i;
  throw new Error('draw: no outcome has a chance above 0');
}
/** Draw one basis index from a probability list. */
export function draw(p: number[], rand: () => number): number {
  const w=samplingWeights(p);
  return drawWeights(w,w.reduce((a,b)=>a+b,0),rand);
}
/** Counts for a valid ideal distribution; zero shots returns zero counts without drawing. */
export const sample = (p: number[], shots: number, rand: () => number): number[] => {
  if (!Number.isSafeInteger(shots) || shots < 0) throw new RangeError('sample: shot count must be a nonnegative safe integer');
  const w=samplingWeights(p), mass=w.reduce((a,b)=>a+b,0);
  const counts = w.map(() => 0);
  for (let k = 0; k < shots; k++) counts[drawWeights(w,mass,rand)]++;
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
