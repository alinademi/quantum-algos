import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import * as q from './quantum.ts';

// Stops whose sim, tool or page imports quantum.ts (found with the audit evidence
// checker's import closure). Naming them makes this a grouped test, so the checker
// attaches it only to these stops, not to a stop that reaches quantum.ts only via tests.
const consumers=['abelian-hsp','adapt-vqe','adiabatic','adiabatic-optimization','amplitude-amplification',
 'amplitude-estimation','analog-simulation','ancillas','ansatz','backtracking','barren-plateaus',
 'bases','bell-states','bell-test','bernstein-vazirani','bloch','block-encoding','bomb-tester',
 'boson-sampling','calculus-odes','channel-representations','channels','circuit-cost',
 'circuit-identities','circuit-languages','circuits','classical-gates','classical-shadows',
 'classical-simulation','clifford-group','clifford-t','cnot','coherence-resource',
 'collision-finding','condensed-matter','contextuality','controlled-gates','ctqw','cv-model',
 'data-encoding','decoherence','decomposition','deferred-measurement','density-matrix','deutsch',
 'deutsch-jozsa','differential-equations','discord','discrete-fourier','discrete-log',
 'distance-measures','double-slit','dqi','ea-capacity','early-ft-qpe','electronic-structure',
 'element-distinctness','entanglement','entanglement-entropy','entanglement-measures',
 'entropic-uncertainty','entropy-family','epr','error-correction','error-discretization',
 'error-mitigation','expectation-values','femoco','fermion-mapping','five-qubit-code','fredkin',
 'gate-teleportation','gates','gbs','ghz-paradox','ghz-w','gibbs-sampling','glued-trees',
 'gottesman-knill','gradient-estimation','graph-queries','ground-state-prep','grover','hadamard',
 'hadamard-test','hamiltonian-learning','hhl','hidden-shift','holevo-bound','imaginary-time',
 'interference','interpretations','iqp','iterative-qpe','jones-polynomial','kuperberg',
 'lattice-gauge','lcu','limits','linear-solvers','locc','mach-zehnder','markov-speedup',
 'matrix-functions','matrix-norms','mbqc','mc-speedup','measurement','measurement-problem',
 'mid-circuit','minimum-finding','mitigation-zoo','mixed-states','monogamy','multi-controlled',
 'multi-qubit','nand-tree','native-gates','no-cloning','no-go-theorems','no-signaling',
 'noise-channels','non-abelian-hsp','observables','one-shot-entropies','option-pricing','oracles',
 'order-finding','otoc-echoes','parameter-shift','parity-measurement','partial-measurement',
 'partial-trace','pauli','pauli-rotations','pauli-strings','pec','pell-number-fields','phase',
 'phase-estimation','phase-gates','phase-kickback','pictures','polarization','positive-matrices',
 'postulates','povm','probabilistic-bits','purification','qaoa','qaoa-variants','qdrift','qft','qnn',
 'qpca','qram','qsp','qsvt','qtm','quantum-arithmetic','quantum-capacity','quantum-counting',
 'quantum-data-advantage','quantum-generative','quantum-kernels','quantum-parallelism',
 'quantum-random','quantum-thermo','quantum-walks','quantum-zeno','qubit','qubit-routing',
 'qubitization','qudits','query-model','rcs','recommendation','regev-factoring','repetition-code',
 'resource-theories','reversible','roots-of-unity','rotations','schmidt','schumacher','sdp-solvers',
 'self-testing','separability','shor','shor-code','shots','simon','simon-attacks','simulation',
 'single-qubit-unitary','solovay-kitaev','spatial-search','spectral-theorem','stabilizer-states',
 'state-discrimination','state-prep','steane-code','steering','stern-gerlach','strong-subadditivity',
 'su2','subspace-methods','superactivation','superdense','superposition','svd-polar','swap-test',
 'syndrome','szegedy-walk','tda','teleportation','time-evolution','toffoli','tomography',
 'topological-model','transpilation','transversal-gates','triangle-finding','trotter','tsirelson',
 'twirling','two-qubit-gates','two-qubit-synthesis','uncertainty','uncomputation','universal',
 'variational','von-neumann-entropy','vqd','vqe','xeb','zne','zx-calculus'];

test('every named consumer is a built stop',()=>{
 for(const id of consumers)assert.ok(existsSync(`src/content/stops/${id}.mdx`),id);
});

const close=(a:number,b:number,tol=1e-13)=>assert.ok(Math.abs(a-b)<=tol,`${a} != ${b}`);

test('raw Born weights do not clip unnormalized magnitudes or round away positive support',()=>{
 const x=1+1e-13;
 assert.deepEqual(q.probs([q.c(x),q.c(0),q.c(3,4)]),[x*x,0,25]);
 assert.equal(q.probs([q.c(1e-16)])[0],1e-16*1e-16);
 assert.equal(q.probs([q.c(1.4e-162,1.4e-162)])[0],Number.MIN_VALUE);
 assert.equal(q.abs2(q.c(1.4e-162,1.4e-162)),Number.MIN_VALUE);
 assert.equal(q.probOne([q.c(1),q.c(1.4e-162,1.4e-162)],0),Number.MIN_VALUE);
 const a=q.c(1.5e-162);
 assert.equal(q.norm2([a,a,a,a]),2*Number.MIN_VALUE);
 assert.equal(q.probOne([q.c(1),a,q.c(0),a,q.c(0),a,q.c(0),a],2),2*Number.MIN_VALUE);
 assert.deepEqual(q.readoutProbs([q.c(x),q.c(1e-16),q.c(0)]),[1,1e-16*1e-16,0]);
});

test('normalize finite nonzero vectors without squaring the original scale',()=>{
 for(const x of [Number.MIN_VALUE,1e-200,1e200,Number.MAX_VALUE]){
  assert.deepEqual(q.normalize([q.c(x)]),[q.c(1)]);
  assert.deepEqual(q.normalize([q.c(-x)]),[q.c(-1)]);
  assert.deepEqual(q.normalize([q.c(0,x)]),[q.c(0,1)]);
  assert.deepEqual(q.normalize([q.c(0,-x)]),[q.c(0,-1)]);
 }
 const t=Number.MAX_VALUE, u=q.normalize([q.c(t,t),q.c(0)]);
 close(u[0].re,Math.SQRT1_2); close(u[0].im,Math.SQRT1_2); assert.deepEqual(u[1],q.c(0));
 close(q.norm2(u),1);
 const v=q.normalize([q.c(3e-200,4e-200),q.c(0)]);
 close(v[0].re,.6); close(v[0].im,.8); assert.deepEqual(v[1],q.c(0));
 const w=q.normalize([q.c(Number.MIN_VALUE,Number.MIN_VALUE)]);
 close(w[0].re,Math.SQRT1_2);close(w[0].im,Math.SQRT1_2);
 const d=q.normalize([q.c(1.5),q.c(1.5),q.c(1.5),q.c(1.5),q.c(2*Number.MIN_VALUE)]);
 assert.equal(d[4].re,Number.MIN_VALUE);
 for(const s of [[],[q.c(0)],Array(1),[q.c(1),,q.c(0)],[q.c(Infinity)],[q.c(NaN)]] as q.State[])
  assert.throws(()=>q.normalize(s),RangeError);
});

test('zero counts validate all ideal weights but never call rng',()=>{
 const noDraw=()=>{throw Error('no RNG for zero shots')};
 assert.deepEqual(q.sample([0,.3,.7],0,noDraw),[0,0,0]);
 for(const p of [[],[NaN],[Infinity],[0],[.2,.2],[-.1,1.1],Array(1),[1,,0]] as number[][]){
  assert.throws(()=>q.sample(p,0,noDraw),RangeError);
  assert.throws(()=>q.draw(p,()=>0),RangeError);
 }
});

test('normalized quantum measurement is invariant under extreme nonzero common scale',()=>{
 for(const x of [1e-200,1,1e200]){
  const s=[q.c(x),q.c(2*x)];
  assert.deepEqual(q.measureQubit(s,0,()=>.79),{result:1,state:[q.c(0),q.c(1)]});
  assert.deepEqual(q.measureQubit(s,0,()=>.81),{result:0,state:[q.c(1),q.c(0)]});
 }
 const s=[q.c(Number.MAX_VALUE),q.c(Number.MIN_VALUE)];
 assert.deepEqual(q.measureQubit(s,0,()=>0),{result:1,state:[q.c(0),q.c(1)]});
 assert.deepEqual(q.measureQubit(s,0,()=>Number.MIN_VALUE),{result:0,state:[q.c(1),q.c(0)]});
 assert.equal(q.measureQubit([q.c(Number.MAX_VALUE),q.c(0)],0,()=>0).result,0);
 // Four individually underflowing squared components have a representable branch mass.
 const a=1.5e-162, many=[q.c(1),q.c(a),q.c(0),q.c(a),q.c(0),q.c(a),q.c(0),q.c(a)];
 assert.deepEqual(q.measureQubit(many,2,()=>Number.MIN_VALUE),
   {result:1,state:[q.c(0),q.c(.5),q.c(0),q.c(.5),q.c(0),q.c(.5),q.c(0),q.c(.5)]});

 for(const v of [Array(2),[q.c(1),,q.c(0),q.c(0)]] as q.State[])
  assert.throws(()=>q.measureQubit(v,0,()=>0),RangeError);
});
