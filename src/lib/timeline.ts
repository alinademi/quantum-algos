// The quantum computing timeline: one typed list, read by /timeline and the home page.
// Rules (issue #556): sorted by date; every source is a key in docs/references.md; every lesson is an id in docs/curriculum.md.
// Year is the year the registry row gives for the cited version. "Claim" events are contested; the classical "reply" follows as its own event.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

export type Kind = 'algorithm' | 'theory' | 'hardware' | 'crypto' | 'claim' | 'reply';
export type TimelineEvent = { year: number; month?: number; title: string; line: string; kind: Kind; sources: string[]; lessons: string[] };

export const kindLabel: Record<Kind, string> = { algorithm: 'Algorithm', theory: 'Theory', hardware: 'Hardware', crypto: 'Cryptography', claim: 'Advantage claim', reply: 'Classical reply' };

export const events: TimelineEvent[] = [
  { year: 1980, title: 'A quantum model of a computer', line: 'Benioff describes a quantum mechanical model of a Turing machine.', kind: 'theory', sources: ['benioff-1980-computer'], lessons: ['qtm'] },
  { year: 1982, title: 'Simulating physics with computers', line: 'Feynman asks what a computer built from quantum parts could do for simulating physics.', kind: 'theory', sources: ['feynman-1982-simulation'], lessons: ['simulation'] },
  { year: 1985, title: 'The universal quantum computer', line: 'Deutsch defines a universal quantum computer.', kind: 'theory', sources: ['deutsch-1985-universal'], lessons: ['qtm', 'universal'] },
  { year: 1992, title: 'Deutsch-Jozsa algorithm', line: 'Deutsch and Jozsa give a problem that a quantum computer solves with far fewer queries than an exact classical method.', kind: 'algorithm', sources: ['deutsch-jozsa-1992'], lessons: ['deutsch', 'deutsch-jozsa'] },
  { year: 1993, title: 'Teleportation', line: 'Bennett and coauthors show how to send an unknown quantum state using shared entanglement and classical bits.', kind: 'theory', sources: ['bennett-1993-teleportation'], lessons: ['teleportation'] },
  { year: 1995, title: 'The first error-correcting code', line: 'Shor describes a code that spreads one qubit over nine qubits to protect it from some errors.', kind: 'theory', sources: ['shor-1995-memory'], lessons: ['shor-code', 'error-correction'] },
  { year: 1996, title: 'Grover search', line: 'Grover gives a quantum algorithm that searches an unsorted list of N items in about the square root of N steps.', kind: 'algorithm', sources: ['grover-1996-search'], lessons: ['grover'] },
  { year: 1996, title: 'Quantum simulators', line: 'Lloyd shows that a quantum computer can simulate local quantum systems efficiently.', kind: 'theory', sources: ['lloyd-1996-simulation'], lessons: ['simulation', 'trotter'] },
  { year: 1996, title: 'Fault tolerance with a constant error rate', line: 'Aharonov and Ben-Or show that quantum computing can be made reliable if the error per gate is small enough. Knill, Laflamme and Zurek, and Kitaev, give related results in 1997.', kind: 'theory', sources: ['aharonov-1996-threshold', 'knill-1997-resilient', 'kitaev-1997-computation'], lessons: ['threshold', 'fault-tolerance'] },
  { year: 1997, title: 'Shor factoring', line: 'Shor gives quantum algorithms for factoring and discrete logarithms that run in polynomial time. This is the journal version; the first arXiv version is from 1995.', kind: 'algorithm', sources: ['shor-1997-algorithms'], lessons: ['shor', 'order-finding'] },
  { year: 1997, title: 'Quantum complexity theory', line: 'Bernstein and Vazirani set up quantum complexity theory, and give the Fourier sampling problem behind the Bernstein-Vazirani algorithm.', kind: 'algorithm', sources: ['bernstein-1997-complexity'], lessons: ['bernstein-vazirani', 'bqp'] },
  { year: 1997, title: 'Simon algorithm', line: 'Simon gives a problem where a quantum computer needs exponentially fewer queries than any classical randomized method.', kind: 'algorithm', sources: ['simon-1997-power'], lessons: ['simon'] },
  { year: 2009, title: 'HHL linear systems', line: 'Harrow, Hassidim and Lloyd give a quantum algorithm for linear systems of equations, with conditions on the input and the output.', kind: 'algorithm', sources: ['harrow-2009-linear-systems'], lessons: ['hhl', 'linear-solvers'] },
  { year: 2014, title: 'QAOA', line: 'Farhi, Goldstone and Gutmann propose a quantum approximate optimization algorithm.', kind: 'algorithm', sources: ['farhi-2014-qaoa'], lessons: ['qaoa'] },
  { year: 2014, title: 'First variational eigenvalue solver', line: 'Peruzzo and coauthors run a variational eigenvalue solver on a photonic quantum processor.', kind: 'hardware', sources: ['peruzzo-2014-vqe'], lessons: ['vqe'] },
  { year: 2017, title: 'Quantum recommendation systems', line: 'Kerenidis and Prakash give a quantum algorithm for recommendation systems that assumes fast quantum access to the data.', kind: 'claim', sources: ['kerenidis-2017-recommendation'], lessons: ['recommendation'] },
  { year: 2018, title: 'The NISQ era', line: 'Preskill names the NISQ era: noisy quantum devices with about 50 to 100 qubits.', kind: 'theory', sources: ['preskill-nisq'], lessons: ['nisq'] },
  { year: 2019, title: 'Sycamore advantage claim', line: 'Google reports that its 53-qubit Sycamore chip did a sampling task that it says no classical computer could do in a practical time.', kind: 'claim', sources: ['arute-2019-sycamore'], lessons: ['sycamore-2019', 'rcs'] },
  { year: 2019, title: 'Classical reply to Sycamore', line: 'Pednault and coauthors argue that disk storage lets a classical computer simulate the Sycamore circuits in days, not thousands of years.', kind: 'reply', sources: ['pednault-2019-sycamore'], lessons: ['classical-pushback'] },
  { year: 2019, title: 'Classical reply to quantum recommendation', line: 'Tang gives a classical algorithm for recommendation systems that matches the quantum one up to polynomial factors, with comparable access to the data.', kind: 'reply', sources: ['tang-2019-recommendation'], lessons: ['dequantization', 'recommendation'] },
  { year: 2020, title: 'Jiuzhang advantage claim', line: 'Zhong and coauthors report a photonic Gaussian boson sampling experiment and claim quantum computational advantage.', kind: 'claim', sources: ['zhong-2020-jiuzhang'], lessons: ['ustc-advantage', 'gbs'] },
  { year: 2021, title: 'Classical reply to Jiuzhang', line: 'Villalonga and coauthors give a classical method that approximates the output of the experiment (arXiv version).', kind: 'reply', sources: ['villalonga-2021-gbs'], lessons: ['classical-pushback', 'gbs'] },
  { year: 2022, title: 'Second classical reply to Sycamore', line: 'Pan, Chen and Zhang report a classical method for the Sycamore sampling problem.', kind: 'reply', sources: ['pan-2022-sycamore'], lessons: ['classical-pushback'] },
  { year: 2023, title: 'IBM utility claim', line: 'Kim and coauthors report evidence that a noisy IBM processor gives useful results before fault tolerance.', kind: 'claim', sources: ['kim-2023-utility'], lessons: ['utility-2023'] },
  { year: 2023, title: 'Logical qubits on atom arrays', line: 'Bluvstein and coauthors run logical-qubit circuits on a reconfigurable neutral-atom array.', kind: 'hardware', sources: ['bluvstein-2023-logical'], lessons: ['atom-arrays', 'logical-qubits'] },
  { year: 2024, title: 'Classical reply to IBM utility', line: 'Tindall and coauthors simulate the IBM kicked Ising experiment with tensor networks on classical computers.', kind: 'reply', sources: ['tindall-2024-kicked'], lessons: ['classical-pushback', 'utility-2023'] },
  { year: 2024, title: 'Error correction below threshold', line: 'Google Quantum AI reports a surface code memory that works below the error threshold on a superconducting chip.', kind: 'hardware', sources: ['google-2024-threshold'], lessons: ['willow-2024', 'surface-code', 'threshold'] },
  { year: 2024, title: 'First post-quantum standard for key exchange', line: 'NIST publishes FIPS 203, a module-lattice key-encapsulation standard meant to resist quantum attacks.', kind: 'crypto', sources: ['nist-2024-fips203'], lessons: ['ml-kem', 'post-quantum'] },
  { year: 2025, title: 'Factoring RSA-2048 with under a million qubits', line: 'Gidney estimates that 2048-bit RSA can be factored with less than a million noisy qubits (arXiv version).', kind: 'crypto', sources: ['gidney-2025-million'], lessons: ['q-day', 'rsa'] },
  { year: 2025, title: 'Regev factoring algorithm', line: 'Regev gives a new quantum factoring algorithm with a smaller gate count than Shor in the asymptotic model. This is the journal version; the first arXiv version is from 2023.', kind: 'algorithm', sources: ['regev-2025-factoring'], lessons: ['regev-factoring'] },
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
