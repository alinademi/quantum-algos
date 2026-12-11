// Shared controls and state-vector readouts for the circuit-region labs.
// Each stop supplies its own experiment. All operations use qubit 0 as the leftmost bit.
import { pct } from '../draw.ts';
import { c, abs, abs2, add, mul, scale, conj, sub, expi, basis, plus, minus, tensor, matVec, matMul, dagger, inner, label, X, Y, Z, I, H, S, T, P, RX, RY, RZ, type C, type State, type Matrix } from '../quantum.ts';

export type Values = Record<string, string>;
export type Control = { key: string; label: string; options: { value: string; label: string }[]; active?: (v: Values) => boolean };
export type Row = { label: string; value: string };
export type Diagram = { n: number; ops: { name: string; wires: number[] }[]; current: number; measureWires?: number[] };
export type Step = { measuredWires?: number[]; condition?: { outcome: string; p: number }; start?: string; diagram?: Diagram; title: string; note: string; state?: State; distribution?: { labels: string[]; p: number[] }; rows?: Row[]; estimate?: { label: string; values: number[] } };
export type Lab = { controls: Control[]; run: (v: Values) => Step[] };
export type Op = { name: string; wires: number[]; matrix: Matrix };
export const choice = (key: string, label: string, options: readonly (string | [string, string])[], active?: Control['active']): Control => ({
  key, label, active, options: options.map(o => typeof o === 'string' ? { value: o, label: o } : { value: o[0], label: o[1] }),
});
export const defaults = (lab: Lab): Values => Object.fromEntries(lab.controls.map(x => [x.key, x.options[0].value]));
export const deg = (x: string | number) => Number(x) * Math.PI / 180;
export const angles = ['0', '30', '45', '60', '90', '120', '180', '270', '360'];
// Finite-angle examples: round near-endpoint values for meters only, never in the sampler.
// Text must mark any rounded (rather than exactly represented) endpoint as approximate.
export const displayProbability=(p:number)=>p<1e-15?0:p>1-1e-15?1:p;
export const idealProbabilityText = (p:number) => {
  const shown = displayProbability(p);
  return (shown !== p ? '≈' : '') + pct(shown);
};
export const num = (x: number) => Math.abs(x) < 1e-12 ? '0' : Number(x.toPrecision(6)).toString();
export function complex(a: C): string {
  if (Math.abs(a.im) < 1e-12) return num(a.re);
  if (Math.abs(a.re) < 1e-12) return num(a.im) + 'i';
  return num(a.re) + (a.im < 0 ? ' − ' : ' + ') + num(Math.abs(a.im)) + 'i';
}
// A conditional state is sampled directly, not by counting rejected preparations.
export const shotDescription = (s: Step, n: number): string => s.condition
  ? n+' accepted shots, conditional on '+s.condition.outcome+' (branch probability '+num(s.condition.p)+'; expected raw attempts ≈ '+num(n/s.condition.p)+')'
  : n+' fresh shots';
export const row = (label: string, value: string | number): Row => ({ label, value: typeof value === 'number' ? (Number.isSafeInteger(value)?String(value):num(value)) : value });
export const details = (title: string, note: string, rows: Row[]): Step => ({ title, note, rows });
export const stateStep = (title: string, note: string, state: State, rows?: Row[], condition?: Step['condition']): Step => ({ title, note, state, rows, ...(condition ? { condition } : {}) });
const names = new WeakMap<State,string>();
const named = (state:State, name:string):State => { names.set(state,name);return state; };
export const ket = (name: string): State => named(ketVector(name),'|'+name+'⟩');
const ketVector = (name: string): State => {
  if (name === '0' || name === '1') return basis(1, +name);
  // Named basis states have mathematically exact zero components and balanced amplitudes.
  if (name === '+') return plus();
  if (name === '−') return minus();
  if (name === '+i') return [c(Math.SQRT1_2), c(0, Math.SQRT1_2)];
  if (name === '−i') return [c(Math.SQRT1_2), c(0, -Math.SQRT1_2)];
  throw Error('unknown ket: ' + name);
};
export const kets = ['0', '1', '+', '−', '+i', '−i'];
export const product = (...kets: string[]) => named(kets.map(ket).reduce(tensor),kets.map(k=>'|'+k+'⟩').join(' '));
export const bits = (n: number) => Array.from({ length: 2 ** n }, (_, i) => i.toString(2).padStart(n, '0'));
export const bstate = (s: string) => {
  if (!/^[01]{1,30}$/.test(s)) throw new RangeError('invalid basis bitstring');
  return named(basis(s.length, parseInt(s, 2)),'|'+s+'⟩');
};
export function describeState(s:State):string {
 const known=names.get(s);if(known)return known;
 const a=s.flatMap((z,i)=>abs2(z)>1e-20?[complex(z)+' '+label(i,Math.log2(s.length))]:[]);
 return a.length<=4?a.join(' + '):'the displayed '+Math.log2(s.length)+'-qubit input state';
}
// Index-based validation deliberately sees holes, unlike every/some on sparse arrays.
function dense<T>(a: T[], valid: (x: T) => boolean): boolean {
  if (!Array.isArray(a)) return false;
  for (let i=0;i<a.length;i++) if (!Object.hasOwn(a,i) || !valid(a[i])) return false;
  return true;
}
const finiteComplex = (z: C) => Number.isFinite(z?.re) && Number.isFinite(z?.im);
function stateSize(s: State, min = 1): number {
  const n = Math.log2(s?.length);
  if (!Number.isInteger(n) || n < min || n > 30 || !dense(s,finiteComplex))
    throw new RangeError('invalid finite dense state');
  return n;
}
const validWires = (wires: number[], n: number) =>
  dense(wires, w => Number.isInteger(w) && w >= 0 && w < n) && new Set(wires).size === wires.length;
function square(m: Matrix, d = m?.length) {
  if (!Number.isInteger(d) || d < 1 || m?.length !== d || !dense(m,r => r?.length === d && dense(r,finiteComplex)))
    throw new RangeError('invalid finite square matrix');
}
// Dense constructors are visualization helpers, not scalable quantum execution.
const MAX_MATRIX = 1024;
function matrixSize(n: number) {
  if (!Number.isInteger(n) || n < 1 || n > MAX_MATRIX) throw new RangeError('invalid dense matrix size');
}
export const eye = (n: number): Matrix => {
  matrixSize(n);
  return Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => c(+(i === j))));
};
export const permutation = (n: number, map: (x: number) => number): Matrix => {
  matrixSize(n);
  const targets = Array.from({ length: n }, (_, j) => map(j));
  if (targets.some(x => !Number.isInteger(x) || x < 0 || x >= n) || new Set(targets).size !== n) throw Error('not a permutation');
  return eye(n).map((r, i) => r.map((_, j) => c(+(targets[j] === i))));
};
export const control = (u: Matrix, count = 1, on = 2 ** count - 1): Matrix => {
  square(u);
  if (!Number.isInteger(count) || count < 0 || count > 30 || !Number.isInteger(on) || on < 0 || on >= 2 ** count)
    throw new RangeError('invalid control count or pattern');
  const d = u.length, out = eye(d * 2 ** count);
  for (let i = 0; i < d; i++) for (let j = 0; j < d; j++) out[on * d + i][on * d + j] = u[i][j];
  return out;
};
export const SWAP = permutation(4, x => ((x & 1) << 1) | (x >> 1));
export const op = (name: string, matrix: Matrix, ...wires: number[]): Op => ({ name, matrix, wires });
export const cx = (a: number, b: number) => op('CNOT', control(X), a, b);
export const ccx = (a: number, b: number, t: number) => op('Toffoli', control(X, 2), a, b, t);
export const swap = (a: number, b: number) => op('SWAP', SWAP, a, b);
export const G: Record<string, Matrix> = { I, X, Y, Z, H, S, T, 'S†': dagger(S), 'T†': dagger(T), SX: matMul(H, matMul(S, H)) };
export const gate = (name: string, wire = 0) => {
  if (!Object.hasOwn(G,name)) throw new RangeError('unknown gate');
  return op(name,G[name],wire);
};
export const rotation = (axis: string, degrees: string | number, wire = 0) => {
  const turns = Number(degrees);
  if (!['X','Y','Z'].includes(axis) || !Number.isFinite(turns) || !Number.isFinite(deg(turns))) throw new RangeError('invalid rotation');
  // Analytic half-angle values for exact multiples of 180°, retaining the 720° spinor period.
  const quarter = ((turns / 180 % 4) + 4) % 4;
  let matrix: Matrix;
  if (Number.isFinite(turns) && turns % 180 === 0 && ['X','Y','Z'].includes(axis)) {
    const co = [1,0,-1,0][quarter], si = [0,1,0,-1][quarter];
    matrix = axis === 'X' ? [[c(co),c(0,-si)],[c(0,-si),c(co)]]
      : axis === 'Y' ? [[c(co),c(-si)],[c(si),c(co)]]
      : [[c(co,-si),c(0)],[c(0),c(co,si)]];
  } else matrix = ({ X: RX, Y: RY, Z: RZ })[axis]!(deg(degrees));
  return op('R' + axis + '(' + degrees + '°)', matrix, wire);
};
/** Finite linear action, including zero, unnormalized and nonunitary maps. */
export function apply(state: State, o: Op): State {
  const n = stateSize(state);
  if (!o || !validWires(o.wires,n)) throw new RangeError('invalid gate wires');
  const k = o.wires.length, d = 2 ** k;
  square(o.matrix,d);
  const masks = o.wires.map(w => 2 ** (n - w - 1));
  const mask = masks.reduce((a, b) => a | b, 0);
  const offset = (i: number) => masks.reduce((v, m, j) => v | (i & (1 << (k - j - 1)) ? m : 0), 0);
  const result = state.map(() => c(0));
  for (let i = 0; i < state.length; i++) {
    if (i & mask) continue;
    const out = matVec(o.matrix, Array.from({ length: d }, (_, j) => state[i | offset(j)]));
    out.forEach((a, j) => { result[i | offset(j)] = a; });
  }
  if (!dense(result,finiteComplex)) throw new RangeError('nonfinite linear result');
  return result;
}
export const runOps = (s: State, ops: Op[]) => {
  stateSize(s,0);
  if (!dense(ops,o => !!o)) throw new RangeError('invalid operation list');
  return ops.reduce(apply,s);
};
// Adjoint of a composed circuit, equal to the inverse for unitary operations.
export const inverse = (ops: Op[]): Op[] => {
  if (!dense(ops,o=>!!o)) throw new RangeError('invalid operation list');
  return [...ops].reverse().map(o=>{
    if (!dense(o.wires,w=>Number.isInteger(w)&&w>=0&&w<30) || new Set(o.wires).size!==o.wires.length)
      throw new RangeError('invalid adjoint wires');
    square(o.matrix,2**o.wires.length);
    return {...o,name:o.name+'†',matrix:dagger(o.matrix)};
  });
};
export const sequence = (start: State, ops: Op[], endNote = '', startLabel?: string, measureWires?: number[]): Step[] => {
  stateSize(start,0);
  if (!dense(ops,o=>!!o)) throw new RangeError('invalid operation list');
  startLabel ??= describeState(start);
  let s = start;
  const diagram = (current: number): Diagram => ({ n: Math.log2(start.length), ops: ops.map(({name,wires}) => ({name,wires})), current, measureWires });
  return [{...stateStep('Start state', 'Started as '+startLabel+'. Qubit 0 is on the left.', s), start:startLabel, diagram: diagram(-1)}, ...ops.map((o, i) => {
    s = apply(s, o);
    return {...stateStep(o.name + ' on ' + o.wires.map(w => 'q' + w).join(', '), 'Started as '+startLabel+', after '+o.name+': '+(i === ops.length - 1 && endNote ? endNote : 'the state below is before measurement.'), s, o.matrix.length <= 4 ? matrixRows(o.matrix) : undefined), start:startLabel, diagram: diagram(i)};
  })];
};
export const matrixRows = (m: Matrix): Row[] => m.map((r, i) => row('Matrix row ' + i, r.map(complex).join('  ')));
function bitMask(s: State, wire: number, outcome: number): number {
  const n = stateSize(s);
  if (!validWires([wire],n) || (outcome !== 0 && outcome !== 1))
    throw new RangeError('invalid wire or binary outcome');
  return 1 << (n-wire-1);
}
// Raw Born mass: zero only for a zero projected vector, or fail explicitly if
// its positive weight cannot be represented. The norm is evaluated separately
// so a rounded subnormal squared weight does not distort the conditional state.
function representedWeight(p:number,norm:number):number {
  if (p<2**-1022) p=norm*norm;
  if (!Number.isFinite(p) || (norm>0 && p===0)) throw new RangeError('unrepresentable Born weight');
  return p;
}
function born(s: State, keep: (i: number) => boolean) {
  let p=0, norm=0;
  for (let i=0;i<s.length;i++) if (keep(i)) {
    const a=s[i];
    p+=abs2(a);
    norm=Math.hypot(norm,a.re,a.im);
  }
  return {p:representedWeight(p,norm),norm};
}
/** Raw projected squared weight; a probability for a normalized input. */
export const probability = (s: State, wire: number, value = 1): number => {
  const mask=bitMask(s,wire,value);
  return born(s,i=>+!!(i&mask)===value).p;
};
/** Raw projected weight and normalized conditional vector; null for exact zero support. */
export function branch(s: State, wire: number, outcome: number): { p: number; state: State } | null {
  const mask=bitMask(s,wire,outcome), keep=(i:number)=>+!!(i&mask)===outcome;
  const {p,norm}=born(s,keep);
  return p===0 ? null : {p,state:s.map((a,i)=>keep(i)?c(a.re/norm,a.im/norm):c(0))};
}
/** Physical mixture of normalized vectors with nonnegative weights summing to one. */
export function mixture(branches: { p: number; state: State }[]): number[] {
  if (!branches.length || !dense(branches,b=>!!b && Number.isFinite(b.p) && b.p>=0 && b.p<=1+1e-12))
    throw new RangeError('invalid mixture weights');
  if (Math.abs(branches.reduce((t,b)=>t+b.p,0)-1)>1e-10) throw new RangeError('mixture weights must sum to one');
  const n=stateSize(branches[0].state,0),out=Array(2**n).fill(0) as number[];
  for (const b of branches) {
    if (stateSize(b.state,0)!==n) throw new RangeError('mixture state dimension mismatch');
    const weights=bornWeights(b.state);
    if (Math.abs(weights.reduce((t,p)=>t+p,0)-1)>1e-10) throw new RangeError('mixture state must be normalized');
    weights.forEach((p,i)=>{out[i]+=b.p*p;});
  }
  return out;
}
// Roundoff at the mathematical endpoints only; never hide an invalid model probability.
const endpointProbability = (p:number) => p < 0 && p >= -1e-12 ? 0 : p > 1 && p <= 1+1e-12 ? 1 : p;
export const distribution = (title: string, note: string, labels: string[], p: number[], rows?: Row[], measuredWires?: number[]): Step => ({ title, note, distribution: { labels, p: p.map(endpointProbability) }, rows, ...(measuredWires ? {measuredWires} : {}) });
export const densityRows = (s: State): Row[] => matrixRows(s.map(a => s.map(b => mul(a, conj(b)))));
export const phaseRotation = (p: Matrix, theta: number): Matrix => { const h = expi(theta); return p.map((r, i) => r.map((x, j) => add(c(i === j ? h.re : 0), mul(c(0, -h.im), x)))); };
/** Squared pure-state fidelity F = |⟨ψ|φ⟩|², for normalized states of equal dimension. */
export const fidelity = (a: State, b: State): number => abs2(inner(a,b));
export const matrixGap = (a: Matrix, b: Matrix): number => Math.max(...a.flatMap((r, i) => r.map((v, j) => abs(sub(v, b[i][j])))));
export const fullMatrix = (n: number, ops: Op[]): Matrix => eye(2 ** n).map((_, j) => runOps(basis(n, j), ops)).reduce((m: Matrix, col, j) => {
  col.forEach((x, i) => { m[i][j] = x; }); return m;
}, eye(2 ** n));
export const maxColumnGap = (a: Matrix, b: Matrix) => matrixGap(a, b);
function bornWeights(s: State): number[] {
  return s.map(a=>representedWeight(abs2(a),Math.hypot(a.re,a.im)));
}
/** Born readout weights in standard order, clamping tiny endpoint roundoff. */
export const stateDistribution = (s: State) => {
  const n=stateSize(s,0);
  return {labels:s.map((_,i)=>label(i,n)),p:bornWeights(s).map(endpointProbability)};
};
/** Joint Born readout on the measured wires, in their listed order. */
export function measurementDistribution(s: State, wires: number[]) {
  const n=stateSize(s);
  if (!validWires(wires,n) || !wires.length) throw new RangeError('invalid measured wires');
  const p=Array(2**wires.length).fill(0) as number[], norms=p.slice();
  s.forEach((a,i)=>{
    const k=wires.reduce((k,w)=>2*k+((i>>(n-1-w))&1),0);
    p[k]+=abs2(a);
    norms[k]=Math.hypot(norms[k],a.re,a.im);
  });
  return {labels:bits(wires.length),p:p.map((x,i)=>endpointProbability(representedWeight(x,norms[i])))};
}
export const partialReadout = (s: Step) => !!(!s.distribution && s.state && s.diagram?.measureWires?.length && s.diagram.measureWires.length < s.diagram.n);
// A subset or a full permutation needs a readout distinct from standard basis order.
export const alternateReadout = (s: Step) => !!(!s.distribution && s.state && s.diagram?.measureWires &&
  (partialReadout(s) || s.diagram.measureWires.some((w,i)=>w!==i)));
export function stepDistribution(s: Step, allWires = false) {
  if (s.distribution || !s.state) return s.distribution;
  const wires=s.diagram?.measureWires;
  if (!allWires && wires!==undefined) {
    if (s.diagram!.n!==Math.log2(s.state.length)) throw new RangeError('invalid diagram dimension');
    const d=measurementDistribution(s.state,wires);
    if (alternateReadout(s)) return d;
  }
  return stateDistribution(s.state);
}
// Amplitudes are only shown in the standard basis order, never alongside a marginal or reordered readout.
export const stepAmplitude = (s: Step, i: number, allWires = false) =>
  !s.distribution && s.state && (allWires || !alternateReadout(s)) ? s.state[i] : undefined;
// An estimate belongs to its declared outcome order, not a hypothetical alternate order.
export const stepEstimate = (s: Step, allWires = false) => allWires && alternateReadout(s) ? undefined : s.estimate;
export const readoutLabel = (s: Step, allWires = false) => s.measuredWires?.length
  ? 'Measured wires: '+s.measuredWires.map(w=>'q'+w).join(', ')
  : s.state && s.diagram?.measureWires?.length && !allWires
  ? 'Circuit measurement wires: '+s.diagram.measureWires.map(w=>'q'+w).join(', ')+(partialReadout(s)?' (marginal probabilities)':'')
  : s.state ? 'Hypothetical all-wire readout (standard basis)' : 'Model outcomes';


// Compensated sum of weighted values without globally prescaling the scores:
// a small surviving term must not disappear when large terms cancel.
function weightedMean(values:number[],weights:number[],mass:number):number {
  let sum=0, correction=0, magnitude=0, lo=Infinity, hi=-Infinity;
  for(let i=0;i<weights.length;i++) if(weights[i]>0){
    lo=Math.min(lo,values[i]);hi=Math.max(hi,values[i]);
    magnitude=Math.max(magnitude,Math.abs(values[i]));
  }
  if(lo===hi) return lo;
  const factor=magnitude<2**-1022?magnitude:1;
  for(let i=0;i<weights.length;i++) if(weights[i]>0){
    const x=(weights[i]/mass)*(values[i]/factor), next=sum+x;
    correction+=Math.abs(sum)>=Math.abs(x)?(sum-next)+x:(x-next)+sum;
    sum=next;
  }
  const mean=(sum+correction)*factor;
  if(Number.isFinite(mean)) return Math.max(lo,Math.min(hi,mean));
  // Only needed when rounding near MAX_VALUE makes a convex sum overflow.
  const scaled=weights.reduce((s,w,i)=>w===0?s:s+(w/mass)*(values[i]/magnitude),0);
  return Math.max(lo,Math.min(hi,magnitude*Math.max(-1,Math.min(1,scaled))));
}
// Empirical mean and ideal standard error of an observable for independent shots.
// Accept the sampler's probability tolerance, clamp its endpoint roundoff, and
// normalize the same weights. No empirical estimate exists for zero shots.
export function estimateShots(p:number[], counts:number[], values:number[]){
 if (!p.length || p.length!==counts.length || p.length!==values.length ||
     !dense(p,x=>Number.isFinite(x) && x>=-1e-12 && x<=1+1e-12) ||
     !dense(counts,x=>Number.isSafeInteger(x) && x>=0) || !dense(values,Number.isFinite))
   throw new RangeError('invalid shot estimate inputs');
 if(Math.abs(p.reduce((a,b)=>a+b,0)-1)>1e-10) throw new RangeError('invalid ideal probability mass');
 const n=counts.reduce((a,b)=>a+b,0);
 if(!Number.isSafeInteger(n) || n<=0) throw new RangeError('shot count must be positive and safe');
 const w=p.map(x=>Math.max(0,Math.min(1,x))), mass=w.reduce((a,b)=>a+b,0);
 // Counts may be observations of a different model, independently of ideal p.
 const sample=weightedMean(values,counts,n), exact=weightedMean(values,w,mass);
 let lo=Infinity, hi=-Infinity;
 for(let i=0;i<w.length;i++) if(w[i]>0){lo=Math.min(lo,values[i]);hi=Math.max(hi,values[i]);}
 if(lo===hi) return {sample,exact:lo,standardError:0};
 // Shift around the ideal mean, not an extreme midpoint (a rare distant
 // outlier can erase the differences of the common scores at that midpoint).
 // Normalize finite differences directly; if subtraction overflows, scale
 // the original scores before that subtraction instead.
 const deltas=values.map((v,i)=>w[i]>0?v-exact:0);
 let magnitude=0, overflow=false;
 for(const d of deltas){
   if(!Number.isFinite(d)) overflow=true;
   else magnitude=Math.max(magnitude,Math.abs(d));
 }
 if(overflow) magnitude=Math.max(Math.abs(lo),Math.abs(hi));
 const a=deltas.map((d,i)=>Number.isFinite(d)?d/magnitude:values[i]/magnitude-exact/magnitude);
 const mean=weightedMean(a,w,mass);
 let deviation=0;
 for(let i=0;i<w.length;i++) if(w[i]>0)
   deviation=Math.hypot(deviation,Math.sqrt(w[i]/mass)*(a[i]-mean));
 // The scaled scores' range is at most 2, so their standard deviation <= 1.
 return {sample,exact,standardError:magnitude*(Math.min(1,deviation)/Math.sqrt(n))};
}
