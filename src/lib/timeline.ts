// The quantum computing timeline: one typed list, read by /timeline and the home page.
// Rules (issue #556): sorted by date; every source is a key in docs/references.md; every lesson is an id in docs/curriculum.md.
// Year is the year the registry row gives for the cited version. "Claim" events are contested; the classical "reply" follows as its own event.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

export type Kind = 'algorithm' | 'theory' | 'hardware' | 'crypto' | 'claim' | 'reply';
export type TimelineEvent = { year: number; month?: number; title: string; line: string; kind: Kind; sources: string[]; lessons: string[] };

export const kindLabel: Record<Kind, string> = { algorithm: 'Algorithm', theory: 'Theory', hardware: 'Hardware', crypto: 'Cryptography', claim: 'Claim', reply: 'Classical reply' };

export const events: TimelineEvent[] = [
  { year: 1980, title: 'A quantum model of a computer', line: 'Benioff describes a quantum mechanical model of a Turing machine.', kind: 'theory', sources: ['benioff-1980-computer'], lessons: ['qtm'] },
  { year: 1982, title: 'Simulating physics with computers', line: 'Feynman asks what a computer built from quantum parts could do for simulating physics.', kind: 'theory', sources: ['feynman-1982-simulation'], lessons: ['simulation'] },
  { year: 1985, title: 'The universal quantum computer', line: 'Deutsch defines a universal quantum computer.', kind: 'theory', sources: ['deutsch-1985-universal'], lessons: ['qtm', 'universal'] },
  { year: 1992, title: 'Deutsch-Jozsa algorithm', line: 'Deutsch and Jozsa give a problem that a quantum computer solves with far fewer queries than an exact classical method.', kind: 'algorithm', sources: ['deutsch-jozsa-1992'], lessons: ['deutsch', 'deutsch-jozsa'] },
  { year: 1993, title: 'Teleportation', line: 'Bennett and coauthors show how to send an unknown quantum state using shared entanglement and classical bits.', kind: 'theory', sources: ['bennett-1993-teleportation'], lessons: ['teleportation'] },
  { year: 1994, title: 'Simon algorithm', line: 'Simon gives an oracle problem that a quantum computer solves exponentially faster than a classical probabilistic one, in the model with oracle access. Presented at FOCS in 1994; journal version 1997.', kind: 'algorithm', sources: ['simon-1997-power'], lessons: ['simon'] },
  { year: 1994, title: 'Shor factoring', line: 'Shor gives quantum algorithms for factoring and discrete logarithms that take a number of steps polynomial in the input size. First presented at FOCS in November 1994; journal version 1997.', kind: 'algorithm', sources: ['shor-1997-algorithms'], lessons: ['shor', 'order-finding'] },
  { year: 1995, title: 'The first quantum error-correcting code', line: 'Shor shows how to store an arbitrary state of n qubits in 9n qubits, so that it survives if at most one qubit in each group of nine decoheres, assuming decoherence acts on qubits independently.', kind: 'theory', sources: ['shor-1995-memory'], lessons: ['shor-code', 'error-correction'] },
  { year: 1996, title: 'Grover search', line: 'Grover gives a quantum algorithm that finds an item in an unsorted list of N items with about the square root of N checks of the search condition. Any classical method needs to look at about N items.', kind: 'algorithm', sources: ['grover-1996-search'], lessons: ['grover'] },
  { year: 1996, title: 'Quantum simulators', line: 'Lloyd shows that a quantum computer can simulate local quantum systems efficiently.', kind: 'theory', sources: ['lloyd-1996-simulation'], lessons: ['simulation', 'trotter'] },
  { year: 1996, title: 'Fault tolerance with a constant error rate', line: 'Aharonov and Ben-Or show that quantum computing can be made reliable if each qubit and gate fails with independent probability below a constant threshold. The result also holds for a weaker model, where the chance of faults at any k places is at most the k-th power of the error rate. Knill, Laflamme and Zurek found similar results independently.', kind: 'theory', sources: ['aharonov-1996-threshold', 'knill-1997-resilient', 'kitaev-1997-computation'], lessons: ['threshold', 'fault-tolerance'] },
  { year: 1997, title: 'Quantum complexity theory', line: 'Bernstein and Vazirani build an efficient universal quantum Turing machine, define the class BQP, and give an oracle problem (recursive Fourier sampling) that a quantum machine solves in polynomial time but a classical probabilistic one cannot. Journal version 1997.', kind: 'algorithm', sources: ['bernstein-1997-complexity'], lessons: ['bernstein-vazirani', 'bqp'] },
  { year: 2009, title: 'HHL linear systems', line: 'Harrow, Hassidim and Lloyd give a quantum algorithm for linear systems of equations, with conditions on the input and the output.', kind: 'algorithm', sources: ['harrow-2009-linear-systems'], lessons: ['hhl', 'linear-solvers'] },
  { year: 2014, title: 'QAOA', line: 'Farhi, Goldstone and Gutmann propose a quantum approximate optimization algorithm.', kind: 'algorithm', sources: ['farhi-2014-qaoa'], lessons: ['qaoa'] },
  { year: 2014, title: 'First variational eigenvalue solver', line: 'Peruzzo and coauthors run a variational eigenvalue solver on a photonic quantum processor.', kind: 'hardware', sources: ['peruzzo-2014-vqe'], lessons: ['vqe'] },
  { year: 2017, title: 'Quantum recommendation systems', line: 'Kerenidis and Prakash give a quantum algorithm for recommendation systems that assumes fast quantum access to the data.', kind: 'claim', sources: ['kerenidis-2017-recommendation'], lessons: ['recommendation'] },
  { year: 2018, title: 'The NISQ era', line: 'Preskill names the NISQ era: noisy quantum computers with 50 to a few hundred qubits.', kind: 'theory', sources: ['preskill-nisq'], lessons: ['nisq'] },
  { year: 2019, title: 'Sycamore advantage claim', line: 'Google reports that its 53-qubit Sycamore chip did a sampling task that it says no classical computer could do in a practical time.', kind: 'claim', sources: ['arute-2019-sycamore'], lessons: ['sycamore-2019', 'rcs'] },
  { year: 2019, title: 'Classical reply to Sycamore', line: 'Pednault and coauthors estimate, without running it, that 20-cycle 53-qubit Sycamore circuits could be simulated on the Summit supercomputer using disk storage in about two and a half days (preprint).', kind: 'reply', sources: ['pednault-2019-sycamore'], lessons: ['classical-pushback'] },
  { year: 2019, title: 'Classical reply to quantum recommendation', line: 'Tang gives a classical algorithm for recommendation systems that matches the quantum one up to polynomial factors, with comparable access to the data.', kind: 'reply', sources: ['tang-2019-recommendation'], lessons: ['dequantization', 'recommendation'] },
  { year: 2020, title: 'Jiuzhang advantage claim', line: 'Zhong and coauthors report a photonic Gaussian boson sampling experiment and claim quantum computational advantage.', kind: 'claim', sources: ['zhong-2020-jiuzhang'], lessons: ['ustc-advantage', 'gbs'] },
  { year: 2021, title: 'Classical reply to Jiuzhang', line: 'Villalonga and coauthors give classical sampling algorithms for Gaussian boson sampling, with a cost quadratic in the number of modes, that score better than two experiments on total variation distance and Kullback-Leibler divergence (preprint).', kind: 'reply', sources: ['villalonga-2021-gbs'], lessons: ['classical-pushback', 'gbs'] },
  { year: 2022, title: 'Second classical reply to Sycamore', line: 'Pan, Chen and Zhang report a classical method for the Sycamore sampling problem.', kind: 'reply', sources: ['pan-2022-sycamore'], lessons: ['classical-pushback'] },
  { year: 2023, title: 'IBM utility claim', line: 'Kim and coauthors report evidence that a noisy IBM processor gives useful results before fault tolerance.', kind: 'claim', sources: ['kim-2023-utility'], lessons: ['utility-2023'] },
  { year: 2023, title: 'Logical qubits on atom arrays', line: 'Bluvstein and coauthors run logical-qubit circuits on a reconfigurable neutral-atom array.', kind: 'hardware', sources: ['bluvstein-2023-logical'], lessons: ['atom-arrays', 'logical-qubits'] },
  { year: 2024, title: 'Classical reply to IBM utility', line: 'Tindall and coauthors simulate the IBM kicked Ising experiment with tensor networks on classical computers.', kind: 'reply', sources: ['tindall-2024-kicked'], lessons: ['classical-pushback', 'utility-2023'] },
  { year: 2024, title: 'Error correction below threshold', line: 'Google Quantum AI reports a surface code memory that works below the error threshold on a superconducting chip.', kind: 'hardware', sources: ['google-2024-threshold'], lessons: ['willow-2024', 'surface-code', 'threshold'] },
  { year: 2024, title: 'First post-quantum standard for key exchange', line: 'NIST publishes FIPS 203, a module-lattice key-encapsulation standard meant to resist quantum attacks.', kind: 'crypto', sources: ['nist-2024-fips203'], lessons: ['ml-kem', 'post-quantum'] },
  { year: 2025, title: 'Factoring RSA-2048 with under a million qubits', line: 'Gidney estimates that a 2048-bit RSA integer can be factored in less than a week with less than a million noisy qubits. It assumes a square grid with nearest-neighbor links, a 0.1% gate error rate, a 1 microsecond surface code cycle and a 10 microsecond control reaction time (preprint).', kind: 'crypto', sources: ['gidney-2025-million'], lessons: ['q-day', 'rsa'] },
  { year: 2025, title: 'Regev factoring algorithm', line: 'Regev gives a quantum factoring circuit with about n^1.5 gates per run for an n-bit number (up to log factors), against about n^2 for Shor. It needs about the square root of n runs plus classical postprocessing, and relies on a number-theoretic heuristic assumption. Journal version 2025; first on arXiv in 2023.', kind: 'algorithm', sources: ['regev-2025-factoring'], lessons: ['regev-factoring'] },
];

const read = (p: string) => readFileSync(join(process.cwd(), p), 'utf8');
export type Cite = { key: string; authors: string; year: string; title: string; url?: string };

/** The Sources table of docs/references.md, by key. The link is the registry URL, else the arXiv abstract page. */
export function registry(): Map<string, Cite> {
  const section = read('docs/references.md').split('\n## Sources\n')[1].split('\n## ')[0];
  const out = new Map<string, Cite>();
  for (const r of section.split('\n').filter((l) => l.startsWith('| ') && !l.startsWith('|---')).slice(1)) {
    const c = r.replace(/^\|\s*/, '').replace(/\s*\|$/, '').split(/\s+\|\s+/).map((x) => x.trim());
    const arxiv = c[8]?.match(/^arXiv:(\S+)$/)?.[1];
    const url = c[9] && c[9] !== '-' ? c[9] : arxiv ? `https://arxiv.org/abs/${arxiv}` : undefined;
    out.set(c[0], { key: c[0], authors: c[1], year: c[2], title: c[3], url });
  }
  return out;
}
