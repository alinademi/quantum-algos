import test from 'node:test';
import assert from 'node:assert/strict';
import katex from 'katex';
import { katexOptions } from './katex-options.mjs';

const mathml = (tex: string) => katex.renderToString(tex, katexOptions).replace(/<annotation[\s\S]*?<\/annotation>/, '');

test('Given the site KaTeX options, when mod renders, then a screen reader gets the word mod', () => {
  for (const tex of [String.raw`c = d \bmod 2`, String.raw`a \equiv b \pmod{N}`]) {
    const out = mathml(tex);
    assert.match(out, /<mtext>mod<\/mtext>/, tex);
    assert.doesNotMatch(out, /<mo[^>]*>\s*<m/, tex + ': an operator must not wrap other elements');
  }
});

test('Given the site KaTeX options, output stays MathML only', () => {
  assert.equal(katexOptions.output, 'mathml');
  assert.doesNotMatch(mathml(String.raw`x^2`), /katex-html/);
});
