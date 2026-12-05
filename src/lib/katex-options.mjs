// KaTeX options for every lesson: MathML only (no KaTeX CSS or fonts), so screen readers read it.
// KaTeX writes \bmod as an <mo> that wraps <mi> letters, which Orca skips, and \pmod as
// separate letters. These macros keep the spacing and write "mod" as text, which is read as a word.
/** @type {import('katex').KatexOptions} */
export const katexOptions = {
  output: 'mathml',
  macros: {
    '\\bmod': '\\mskip4mu\\text{mod}\\mskip4mu',
    '\\pmod': '\\mskip8mu(\\text{mod}\\mskip6mu#1)',
  },
};
