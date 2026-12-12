// The two questions every lesson ends with. The claim is kept as written. Built only from the lesson's own title, answer and myth.
export interface Qa { q: string; a: string }

const need = (s: string, what: string) => { if (!s.trim()) throw new Error(`faq: ${what} is empty`); return s; };

export function lessonFaq(name: string, answer: string, myth: { claim: string; truth: string }): Qa[] {
  return [
    { q: `What does the ${need(name, 'lesson title')} lesson teach?`, a: need(answer, 'answer') },
    { q: `Is this true? ${need(myth.claim, 'myth claim').trim()}`, a: need(myth.truth, 'myth truth') },
  ];
}

// Questions about the site itself. Every sentence is backed by PRODUCT.md, CONTRIBUTING.md or LICENSES.md.
const repo = 'https://github.com/alinademi/quantum-computing-central';
export interface SiteQa extends Qa { link?: { text: string; href: string } }
export const siteFaq: SiteQa[] = [
  {
    q: 'Is Quantum Computing Central free?',
    a: 'Yes. It is free and has no accounts. The only thing it saves is the reading level you choose, in your browser.',
  },
  {
    q: 'Who writes and checks the lessons?',
    a: 'We write and check the lessons. We do not accept pull requests from outside the project. Anyone can report a mistake.',
  },
  {
    q: 'How are the lessons checked?',
    a: 'We check lessons against a written scientific audit standard, and track each audit in public GitHub issues. Every lab says what it is, for example an exact simulation, ideal odds or a math calculation. Reading links must be free, need no login and open at the cited part.',
    link: { text: 'scientific audit standard', href: `${repo}/blob/main/docs/audits/README.md` },
  },
  {
    q: 'How do I report a mistake?',
    a: 'Use the issue forms on GitHub. There is one for a science mistake and one for a bug. A report needs the exact words, where they are, and a source at the exact place or a proof. We check each report against the source and the proof. We do not promise a fix.',
    link: { text: 'issue forms', href: `${repo}/issues/new/choose` },
  },
  {
    q: 'What are the licenses?',
    a: 'Code is under the MIT license. Written content is under CC BY 4.0. A few files and the libraries we install keep their own terms. The licenses page lists the paths.',
    link: { text: 'licenses page', href: `${repo}/blob/main/LICENSES.md` },
  },
];
