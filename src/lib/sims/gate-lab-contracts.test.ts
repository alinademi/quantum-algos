import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { c, basis, X, type State, type Matrix } from '../quantum.ts';
import * as g from './gate-lab.ts';

// Stops whose sim, tool or page imports gate-lab.ts.
// Naming them makes this a grouped test, so the audit evidence checker attaches it
// only to these stops, not to every stop that uses quantum.ts.
const consumers=['abelian-hsp','adapt-vqe','adiabatic','adiabatic-optimization','amplitude-amplification',
 'amplitude-estimation','analog-simulation','ancillas','ansatz','backtracking','barren-plateaus',
 'bell-states','bernstein-vazirani','block-encoding','boson-sampling','circuit-cost',
 'circuit-identities','circuit-languages','circuits','classical-gates','classical-shadows',
 'classical-simulation','clifford-group','clifford-t','cnot','collision-finding','condensed-matter',
 'controlled-gates','ctqw','cv-model','data-encoding','decomposition','deferred-measurement',
 'deutsch','deutsch-jozsa','differential-equations','discrete-log','dqi','early-ft-qpe',
 'electronic-structure','element-distinctness','femoco','fermion-mapping','fredkin',
 'gate-teleportation','gates','gbs','gibbs-sampling','glued-trees','gottesman-knill',
 'gradient-estimation','graph-queries','ground-state-prep','grover','hadamard-test',
 'hamiltonian-learning','hhl','hidden-shift','imaginary-time','iqp','iterative-qpe',
 'jones-polynomial','kuperberg','lattice-gauge','lcu','linear-solvers','markov-speedup','mbqc',
 'mc-speedup','mid-circuit','minimum-finding','multi-controlled','nand-tree','native-gates',
 'non-abelian-hsp','option-pricing','oracles','order-finding','otoc-echoes','parameter-shift',
 'parity-measurement','pauli','pauli-rotations','pauli-strings','pell-number-fields',
 'phase-estimation','phase-gates','phase-kickback','qaoa','qaoa-variants','qdrift','qft','qnn',
 'qpca','qram','qsp','qsvt','qtm','quantum-arithmetic','quantum-counting','quantum-data-advantage',
 'quantum-generative','quantum-kernels','quantum-parallelism','quantum-walks','qubit-routing',
 'qubitization','rcs','recommendation','regev-factoring','reversible','rotations','sdp-solvers',
 'shor','shots','simon','simon-attacks','simulation','single-qubit-unitary','solovay-kitaev',
 'spatial-search','stabilizer-states','state-prep','subspace-methods','swap-test','szegedy-walk',
 'tda','toffoli','topological-model','transpilation','triangle-finding','trotter','two-qubit-gates',
 'two-qubit-synthesis','uncomputation','universal','variational','vqd','vqe','xeb','zx-calculus'];

test('every named consumer is a built stop',()=>{
 for(const id of consumers)assert.ok(existsSync(`src/content/stops/${id}.mdx`),id);
});

const close = (actual: number, expected: number, tol = 1e-13) =>
  assert.ok(Math.abs(actual - expected) <= tol, `${actual} != ${expected}`);
const rejects = (fn: () => unknown) => assert.throws(fn, RangeError);

test('finite dense linear inputs reject malformed state, matrix, wires or output', () => {
  for (const s of [[c(NaN), c(0)], [c(1), c(Infinity)], Array(2), [c(1),,c(0),c(0)], [c(1),c(0),c(0)]] as State[])
    rejects(() => g.apply(s, g.gate('X')));
  for (const o of [g.op('sparse', [Array(2), [c(0),c(1)]],0), g.op('outer hole', Array(2),0), g.op('bad',[[c(1),c(0)],[c(0),c(NaN)]],0),
    g.op('wrong', X, 1), g.op('dup', g.eye(4), 0,0), {...g.gate('X'), wires:Array(1)}])
    rejects(() => g.apply(basis(1,0),o));
  rejects(() => g.apply([c(Number.MAX_VALUE),c(0)], g.op('scale', [[c(2),c(0)],[c(0),c(1)]],0)));
  rejects(() => g.runOps([c(NaN),c(0)], []));
  rejects(() => g.runOps(basis(1,0),Array(1)));
  rejects(() => g.sequence(Array(2),[]));
  rejects(() => g.sequence(basis(1,0),Array(1)));
  rejects(() => g.inverse([g.op('ragged',[[c(1)]],0)]));
  assert.deepEqual(g.inverse([g.op('not unitary',[[c(2),c(0,1)],[c(0),c(0)]],0)])[0].matrix,
    [[c(2,-0),c(0,-0)],[c(0,-1),c(0,-0)]]);

});

test('linear action keeps zero and unnormalized vectors, scalar map and listed wire order', () => {
  const map: Matrix = [[c(2),c(0)], [c(0),c(0)]];
  assert.deepEqual(g.apply([c(3,4),c(1)],g.op('scale projector',map,0)), [c(6,8),c(0)]);
  assert.deepEqual(g.apply([c(0),c(0)],g.gate('X')), [c(0),c(0)]);
  assert.deepEqual(g.apply([c(1),c(-2)],g.op('scalar',[[c(0,2)]])), [c(0,2),c(0,-4)]);
  // Wire 2 is the control, wire 0 target. Derive classically from 3-bit indices.
  for(let i=0;i<8;i++) assert.deepEqual(g.apply(basis(3,i),g.cx(2,0)),basis(3, i%2 ? i^4 : i));
});

test('invalid controls, gate names, bitstrings and angles reject before use', () => {
  rejects(() => g.control(X,-1)); rejects(() => g.control(X,1,2));
  rejects(() => g.control(X,1,.5)); rejects(() => g.control([Array(2),[c(1),c(0)]]));
  rejects(() => g.gate('not-a-gate')); rejects(() => g.gate('constructor'));
  rejects(() => g.rotation('Q',30)); rejects(() => g.rotation('X',Infinity));
  rejects(() => g.bstate('10x')); rejects(() => g.bstate(''));
  assert.deepEqual(g.control(X,0),X);
});

test('raw Born and conditional operations reject malformed bit inputs and weights', () => {
  for (const [wire,value] of [[99,1],[-1,1],[.5,1],[0,2],[0,NaN]]) {
    rejects(() => g.probability(basis(1,0),wire,value));
    rejects(() => g.branch(basis(1,0),wire,value));
  }
  for (const s of [[c(NaN),c(0)], Array(2), [c(1),c(0),c(0)]] as State[]) {
    rejects(() => g.probability(s,0));
    rejects(() => g.branch(s,0,1));
    rejects(() => g.stateDistribution(s));
    rejects(() => g.measurementDistribution(s,[0]));
  }
  rejects(() => g.measurementDistribution(basis(2,0),Array(1)));
  rejects(() => g.probability([c(0),c(1e308)],0));
  rejects(() => g.branch([c(0),c(1e308)],0,1));
  rejects(() => g.branch([c(1),c(1e-200)],0,1));
  assert.equal(g.probability([c(2),c(3,4)],0),25);
  assert.deepEqual(g.branch([c(2),c(3,4)],0,1), {p:25,state:[c(0),c(.6,.8)]});
  assert.equal(g.branch([c(0),c(0)],0,1),null);
  const tiny = g.branch([c(1),c(3e-162)],0,1)!;
  assert.ok(tiny.p>0);
  close(tiny.state[1].re,1); assert.deepEqual(tiny.state[0],c(0));
});

test('measurement marginals preserve exact forbidden outcomes and ordered wires', () => {
  assert.deepEqual(g.measurementDistribution(basis(3,5),[2,0,1]),{labels:['000','001','010','011','100','101','110','111'],p:[0,0,0,0,0,0,1,0]});
  const s = [c(0),c(2),c(0),c(3,4)];
  assert.deepEqual(g.stateDistribution(s).p,[0,4,0,25]);
  assert.deepEqual(g.measurementDistribution(s,[1]).p,[0,29]);
  assert.deepEqual(g.stateDistribution([c(1)]).p,[1]);
  const tiny = [c(1),c(1.4e-162),c(0),c(1.4e-162)];
  assert.equal(g.measurementDistribution(tiny,[1]).p[1],Number.MIN_VALUE);
  assert.equal(g.branch(tiny,1,1)!.p,Number.MIN_VALUE);
  close(g.branch(tiny,1,1)!.state[1].re,Math.SQRT1_2);
  rejects(()=>g.stateDistribution(tiny)); // Individually positive bins are not representable.

});

test('mixture validates physical branch weights and normalized states', () => {
  assert.deepEqual(g.mixture([{p:.25,state:basis(1,0)},{p:.75,state:basis(1,1)}]),[.25,.75]);
  for(const bs of [[], [{p:1,state:[c(2),c(0)]}], [{p:NaN,state:basis(1,0)}],
    [{p:.5,state:basis(1,0)},{p:.5,state:basis(2,0)}], [{p:.5,state:basis(1,0)}], Array(1)])
    rejects(()=>g.mixture(bs));
});

test('shot estimates reject zero shots, malformed distribution, counts and values', () => {
  for (const [p,n,v] of [
    [[1],[0],[1]], [[1],[1],[]], [[1,0],[1],[1,0]], [[.4,.4],[1,1],[1,-1]],
    [[1],[1.2],[1]], [[1],[-1],[1]], [[1],[Infinity],[1]],
    [[1],[1],[NaN]], [[NaN],[1],[1]], [[.5,.5],[Number.MAX_SAFE_INTEGER,1],[1,-1]],
    [Array(1),[1],[1]], [[1],Array(1),[1]], [[1],[1],Array(1)], [[],[],[]]
  ] as [number[],number[],number[]][]) rejects(()=>g.estimateShots(p,n,v));
});

test('shot estimates agree with independently computed mean and variance, even large finite scores', () => {
  const e = g.estimateShots([.25,.75],[2,6],[-2,2]);
  close(e.sample,1); close(e.exact,1); close(e.standardError, Math.sqrt(3/8));
  assert.deepEqual(g.estimateShots([1,0],[5,0],[1,1e308]),{sample:1,exact:1,standardError:0});
  // Empirical observations may be from a different distribution than the ideal model.
  assert.deepEqual(g.estimateShots([1,0],[0,2],[1,1e308]),{sample:1e308,exact:1,standardError:0});
  const large = g.estimateShots([.5,.5],[1,1],[-1e308,1e308]);
  assert.equal(large.sample,0); assert.equal(large.exact,0);
  close(large.standardError/1e308,Math.SQRT1_2);
  const cancellation=g.estimateShots([.25,.25,.5],[1,1,2],[1e308,-1e308,1e-100]);
  assert.equal(cancellation.sample,5e-101); assert.equal(cancellation.exact,5e-101);
  assert.equal(g.estimateShots([.1,.2,.7],[1,2,7],[1e308,1e308,1e308]).standardError,0);
  const subnormal=Number.MIN_VALUE;
  assert.deepEqual(g.estimateShots([.5,.5],[1,1],[subnormal,subnormal]),
    {sample:subnormal,exact:subnormal,standardError:0});
  const tinyScores=g.estimateShots([.5,.5],[1,1],[0,4*subnormal]);
  assert.equal(tinyScores.exact,2*subnormal);
  assert.equal(tinyScores.standardError,subnormal);
  const rare=g.estimateShots([.5,.5,Number.MIN_VALUE],[1,1,0],[1,2,1e20]);
  close(rare.standardError,1/(2*Math.sqrt(2)));
  const rareOverflow=g.estimateShots([.5,.5,Number.MIN_VALUE],[1,1,0],[1e308,1e308+2e292,-1e308]);
  close(rareOverflow.standardError/((1e308+2e292)-1e308),1/(2*Math.sqrt(2)));
  const lo=1e308,hi=lo+2e292;
  const almost=g.estimateShots([.5,.5],[1,1],[lo,hi]);
  close(almost.standardError/(hi-lo),1/(2*Math.sqrt(2)));

});
